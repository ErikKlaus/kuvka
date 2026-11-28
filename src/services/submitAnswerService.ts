import type { AnswerKind } from '@game/partnerRules';
import { toAppError } from './appError';
import type { RpcClientLike } from './roomService';

export interface SubmitAnswerInput {
  readonly roomId: string;
  readonly roundNo: number;
  readonly choiceId: string;
  readonly kind?: AnswerKind;
}

export interface SubmitAnswerResult {
  readonly accepted: boolean;
  readonly allAnswered: boolean;
}

// Pembuat layanan kirim jawaban yang menolak ketukan ganda pada ronde dan jenis yang sama.
export function createSubmitAnswerService(client: RpcClientLike) {
  const submittedKeys = new Set<string>();

  return {
    async submitAnswer(input: SubmitAnswerInput): Promise<SubmitAnswerResult> {
      const kind = input.kind ?? 'ANSWER';
      const lockKey = `${input.roomId}:${input.roundNo}:${kind}`;
      if (submittedKeys.has(lockKey)) {
        return { accepted: false, allAnswered: false };
      }
      submittedKeys.add(lockKey);

      const { data, error } = await client.rpc('submit_answer', {
        p_room_id: input.roomId,
        p_round_no: input.roundNo,
        p_choice_id: input.choiceId,
        p_kind: kind,
      });

      if (error) {
        submittedKeys.delete(lockKey);
        throw toAppError(error);
      }

      const payload = (data ?? {}) as { all_answered?: boolean };
      return { accepted: true, allAnswered: Boolean(payload.all_answered) };
    },

    reset(): void {
      submittedKeys.clear();
    },
  };
}
