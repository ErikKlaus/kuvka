import { createClient } from 'jsr:@supabase/supabase-js@2';
import { handleEngineRequest } from '../_shared/game/engineRouter.ts';
import type { EngineDeps, EngineRequestBody } from '../_shared/game/engineRouter.ts';
import type { GameMode, TeamId } from '../_shared/game/gameMode.ts';
import { MODE_RULES } from '../_shared/game/modeRules.ts';
import type { BotLevel, DifficultySetting, RoomSettings } from '../_shared/game/roomSettings.ts';
import type { QuestionStyle } from '../_shared/game/questionStyle.ts';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Content-Type': 'application/json',
};

// Bentuk respons JSON standar Edge Function game-engine.
function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: CORS_HEADERS });
}

// Entrypoint Deno Edge Function game-engine untuk aksi configure, start, close, dan next.
Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  const authHeader = req.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return jsonResponse({ code: 'UNAUTHENTICATED' }, 401);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });

  const token = authHeader.replace('Bearer ', '');
  const { data: userData, error: authError } = await admin.auth.getUser(token);
  if (authError || !userData.user) {
    return jsonResponse({ code: 'UNAUTHENTICATED' }, 401);
  }

  let body: EngineRequestBody;
  try {
    body = (await req.json()) as EngineRequestBody;
  } catch {
    return jsonResponse({ code: 'INVALID_SETTINGS' }, 400);
  }

  const deps: EngineDeps = {
    getRoom: async (roomId) => {
      if (!roomId) return null;
      const { data, error } = await admin
        .from('rooms')
        .select(
          'id, host_id, status, round_no, mode, mode_queue, category_id, total_rounds, answer_seconds, question_style, difficulty, lives, bot_level, is_locked, question_ids, seed',
        )
        .eq('id', roomId)
        .maybeSingle();
      if (error) {
        console.error('getRoom error:', error);
        throw new Error(error.message);
      }
      if (!data) return null;

      let categorySlug: string | null = null;
      if (data.category_id) {
        const { data: cat } = await admin
          .from('categories')
          .select('slug')
          .eq('id', data.category_id)
          .maybeSingle();
        categorySlug = (cat?.slug as string | null) ?? null;
      }

      const settings: RoomSettings = {
        mode: data.mode as GameMode,
        modeQueue: Array.isArray(data.mode_queue) ? (data.mode_queue as GameMode[]) : [],
        category: categorySlug,
        rounds: data.total_rounds,
        roundTime: data.answer_seconds,
        answerTime: data.answer_seconds,
        questionStyle: data.question_style as QuestionStyle,
        difficulty: data.difficulty as DifficultySetting,
        lives: data.lives,
        bots: 0,
        botLevel: data.bot_level as BotLevel,
        lockRoom: data.is_locked,
      };
      return {
        id: data.id,
        hostId: data.host_id,
        status: data.status,
        roundNo: data.round_no,
        settings,
        questionIds: Array.isArray(data.question_ids) ? (data.question_ids as string[]) : [],
        seed: data.seed ?? 0,
      };
    },
    getPlayers: async (roomId) => {
      const { data } = await admin
        .from('room_players')
        .select('id, user_id, bot_name, team, score, lives, is_ready')
        .eq('room_id', roomId)
        .order('joined_at', { ascending: true });
      return (data ?? []).map((p) => ({
        id: p.id,
        userId: p.user_id,
        isBot: p.bot_name !== null,
        isReady: p.is_ready,
        team: p.team as TeamId | null,
        score: p.score,
        lives: p.lives,
      }));
    },
    listPlayableQuestionIds: async (settings) => {
      let categoryId: string | null = null;
      const allowedCategories = MODE_RULES[settings.mode].categories as readonly string[];
      if (settings.category && allowedCategories.includes(settings.category)) {
        const { data: cat } = await admin
          .from('categories')
          .select('id')
          .eq('slug', settings.category)
          .maybeSingle();
        categoryId = cat?.id ?? null;
      }
      const { data } = await admin.rpc('list_playable_question_ids', {
        p_category_id: categoryId,
        p_style: settings.questionStyle,
        p_difficulty: settings.difficulty,
        p_mode: settings.mode,
      });
      return (data ?? []).map((row: { question_id: string }) => row.question_id);
    },
    getQuestion: async (questionId) => {
      const { data, error } = await admin
        .from('questions')
        .select('id, style, context, text, image_path')
        .eq('id', questionId)
        .maybeSingle();
      if (error || !data) {
        if (error) console.error('getQuestion error:', error);
        return null;
      }
      const { data: choiceRows, error: choiceErr } = await admin
        .from('choices')
        .select('id, text, is_correct, position')
        .eq('question_id', questionId)
        .order('position', { ascending: true });
      if (choiceErr) {
        console.error('getQuestion choices error:', choiceErr);
        return null;
      }
      const choices = (choiceRows ?? []).map((c) => ({
        id: c.id as string,
        text: c.text as string,
        isCorrect: Boolean(c.is_correct),
      }));
      return {
        id: data.id,
        style: data.style,
        context: data.context,
        text: data.text,
        imagePath: data.image_path,
        choices,
      };
    },
    getAnswers: async (roomId, roundNo) => {
      const { data } = await admin
        .from('answers')
        .select('player_id, kind, choice_id, value, elapsed_ms')
        .eq('room_id', roomId)
        .eq('round_no', roundNo);
      return (data ?? []).map((a) => ({
        playerId: a.player_id,
        kind: a.kind,
        choiceId: a.choice_id,
        value: a.value,
        elapsedMs: a.elapsed_ms,
      }));
    },
    applySettings: async (roomId, settings) => {
      let categoryId: string | null = null;
      if (settings.category) {
        const { data: cat } = await admin
          .from('categories')
          .select('id')
          .eq('slug', settings.category)
          .maybeSingle();
        categoryId = cat?.id ?? null;
      }
      const { data } = await admin.rpc('apply_settings', {
        p_room_id: roomId,
        p_mode: settings.mode,
        p_category_id: categoryId,
        p_total_rounds: settings.rounds,
        p_answer_seconds: settings.answerTime,
        p_question_style: settings.questionStyle,
        p_difficulty: settings.difficulty,
        p_lives: settings.lives,
        p_bot_level: settings.botLevel,
        p_is_locked: settings.lockRoom,
        p_mode_queue: settings.modeQueue ?? [],
      });
      return Boolean(data);
    },
    applyRoundStart: async (input) => {
      const { data, error } = await admin.rpc('apply_round_start', {
        p_room_id: input.roomId,
        p_expected_status: input.expectedStatus,
        p_expected_round: input.expectedRound,
        p_next_round: input.nextRound,
        p_read_ms: input.readMs,
        p_duration_ms: input.durationMs,
        p_question_ids: input.questionIds ?? null,
        p_seed: input.seed !== undefined ? input.seed & 0x7fffffff : null,
      });
      if (error) {
        console.error('applyRoundStart error:', error);
        return null;
      }
      const row = Array.isArray(data) ? data[0] : data;
      if (!row) return null;
      return {
        answersOpenMs: new Date(row.answers_open_at).getTime(),
        deadlineMs: row.deadline_at ? new Date(row.deadline_at).getTime() : null,
        serverNowMs: new Date(row.server_now).getTime(),
      };
    },
    applyRoundResult: async (input) => {
      const { data } = await admin.rpc('apply_round_result', {
        p_room_id: input.roomId,
        p_expected_round: input.expectedRound,
        p_next_status: input.nextStatus,
        p_score_deltas: input.scoreDeltas,
        p_next_lives: input.nextLives,
      });
      return Boolean(data);
    },
    broadcast: async (channelName, event, payload) => {
      try {
        const channel = admin.channel(channelName, { config: { private: true } });
        if (typeof (channel as { httpSend?: unknown }).httpSend === 'function') {
          await (channel as { httpSend: (e: string, p: unknown) => Promise<unknown> }).httpSend(
            event,
            payload,
          );
        } else {
          await channel.send({ type: 'broadcast', event, payload });
        }
        await admin.removeChannel(channel);
      } catch (err) {
        console.error('Broadcast failed:', err);
      }
    },
    nowMs: () => Date.now(),
  };

  try {
    const result = await handleEngineRequest(userData.user.id, body, deps);
    if (!result.ok) {
      return jsonResponse({ code: result.code }, result.status);
    }
    return jsonResponse(result.data ?? { ok: true }, 200);
  } catch (err) {
    console.error('game-engine unhandled error:', err);
    return jsonResponse({ code: 'SERVER_ERROR' }, 500);
  }
});
