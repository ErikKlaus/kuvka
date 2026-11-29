export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: '17.1';
  };
  public: {
    Tables: {
      answers: {
        Row: {
          choice_id: string | null;
          created_at: string;
          elapsed_ms: number;
          id: string;
          kind: string;
          player_id: string;
          room_id: string;
          round_no: number;
          value: number | null;
        };
        Insert: {
          choice_id?: string | null;
          created_at?: string;
          elapsed_ms?: number;
          id?: string;
          kind: string;
          player_id: string;
          room_id: string;
          round_no: number;
          value?: number | null;
        };
        Update: {
          choice_id?: string | null;
          created_at?: string;
          elapsed_ms?: number;
          id?: string;
          kind?: string;
          player_id?: string;
          room_id?: string;
          round_no?: number;
          value?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: 'answers_choice_id_fkey';
            columns: ['choice_id'];
            isOneToOne: false;
            referencedRelation: 'choices';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'answers_player_id_fkey';
            columns: ['player_id'];
            isOneToOne: false;
            referencedRelation: 'room_players';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'answers_room_id_fkey';
            columns: ['room_id'];
            isOneToOne: false;
            referencedRelation: 'rooms';
            referencedColumns: ['id'];
          },
        ];
      };
      categories: {
        Row: {
          id: string;
          mode_group: string;
          name: string;
          slug: string;
        };
        Insert: {
          id?: string;
          mode_group: string;
          name: string;
          slug: string;
        };
        Update: {
          id?: string;
          mode_group?: string;
          name?: string;
          slug?: string;
        };
        Relationships: [];
      };
      choices: {
        Row: {
          id: string;
          is_correct: boolean;
          position: number;
          question_id: string;
          text: string;
        };
        Insert: {
          id?: string;
          is_correct?: boolean;
          position?: number;
          question_id: string;
          text: string;
        };
        Update: {
          id?: string;
          is_correct?: boolean;
          position?: number;
          question_id?: string;
          text?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'choices_question_id_fkey';
            columns: ['question_id'];
            isOneToOne: false;
            referencedRelation: 'question_health';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'choices_question_id_fkey';
            columns: ['question_id'];
            isOneToOne: false;
            referencedRelation: 'questions';
            referencedColumns: ['id'];
          },
        ];
      };
      drawings: {
        Row: {
          created_at: string;
          id: string;
          player_id: string;
          prompt_id: string;
          reaction: string | null;
          room_id: string;
          round_no: number;
          strokes: Json;
        };
        Insert: {
          created_at?: string;
          id?: string;
          player_id: string;
          prompt_id: string;
          reaction?: string | null;
          room_id: string;
          round_no: number;
          strokes: Json;
        };
        Update: {
          created_at?: string;
          id?: string;
          player_id?: string;
          prompt_id?: string;
          reaction?: string | null;
          room_id?: string;
          round_no?: number;
          strokes?: Json;
        };
        Relationships: [
          {
            foreignKeyName: 'drawings_player_id_fkey';
            columns: ['player_id'];
            isOneToOne: false;
            referencedRelation: 'room_players';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'drawings_prompt_id_fkey';
            columns: ['prompt_id'];
            isOneToOne: false;
            referencedRelation: 'question_health';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'drawings_prompt_id_fkey';
            columns: ['prompt_id'];
            isOneToOne: false;
            referencedRelation: 'questions';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'drawings_room_id_fkey';
            columns: ['room_id'];
            isOneToOne: false;
            referencedRelation: 'rooms';
            referencedColumns: ['id'];
          },
        ];
      };
      join_rate_limits: {
        Row: {
          attempted_at: string;
          id: number;
          user_id: string;
        };
        Insert: {
          attempted_at?: string;
          id?: never;
          user_id: string;
        };
        Update: {
          attempted_at?: string;
          id?: never;
          user_id?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          avatar_color: string;
          created_at: string;
          display_name: string;
          id: string;
        };
        Insert: {
          avatar_color?: string;
          created_at?: string;
          display_name: string;
          id: string;
        };
        Update: {
          avatar_color?: string;
          created_at?: string;
          display_name?: string;
          id?: string;
        };
        Relationships: [];
      };
      questions: {
        Row: {
          category_id: string;
          context: string | null;
          created_at: string;
          difficulty: string | null;
          id: string;
          image_path: string | null;
          is_active: boolean;
          style: string;
          text: string;
        };
        Insert: {
          category_id: string;
          context?: string | null;
          created_at?: string;
          difficulty?: string | null;
          id?: string;
          image_path?: string | null;
          is_active?: boolean;
          style?: string;
          text: string;
        };
        Update: {
          category_id?: string;
          context?: string | null;
          created_at?: string;
          difficulty?: string | null;
          id?: string;
          image_path?: string | null;
          is_active?: boolean;
          style?: string;
          text?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'questions_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          },
        ];
      };
      room_players: {
        Row: {
          bot_name: string | null;
          id: string;
          is_ready: boolean;
          joined_at: string;
          last_seen_at: string;
          lives: number;
          room_id: string;
          score: number;
          team: string | null;
          user_id: string | null;
        };
        Insert: {
          bot_name?: string | null;
          id?: string;
          is_ready?: boolean;
          joined_at?: string;
          last_seen_at?: string;
          lives?: number;
          room_id: string;
          score?: number;
          team?: string | null;
          user_id?: string | null;
        };
        Update: {
          bot_name?: string | null;
          id?: string;
          is_ready?: boolean;
          joined_at?: string;
          last_seen_at?: string;
          lives?: number;
          room_id?: string;
          score?: number;
          team?: string | null;
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'room_players_room_id_fkey';
            columns: ['room_id'];
            isOneToOne: false;
            referencedRelation: 'rooms';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'room_players_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      rooms: {
        Row: {
          answer_seconds: number;
          answers_open_at: string | null;
          bot_level: string;
          category_id: string | null;
          code: string;
          created_at: string;
          deadline_at: string | null;
          difficulty: string;
          finished_at: string | null;
          host_id: string;
          id: string;
          is_locked: boolean;
          lives: number;
          mode: string;
          mode_queue: string[];
          question_ids: Json;
          question_style: string;
          round_no: number;
          seed: number;
          status: string;
          total_rounds: number;
        };
        Insert: {
          answer_seconds?: number;
          answers_open_at?: string | null;
          bot_level?: string;
          category_id?: string | null;
          code: string;
          created_at?: string;
          deadline_at?: string | null;
          difficulty?: string;
          finished_at?: string | null;
          host_id: string;
          id?: string;
          is_locked?: boolean;
          lives?: number;
          mode?: string;
          mode_queue?: string[];
          question_ids?: Json;
          question_style?: string;
          round_no?: number;
          seed?: number;
          status?: string;
          total_rounds?: number;
        };
        Update: {
          answer_seconds?: number;
          answers_open_at?: string | null;
          bot_level?: string;
          category_id?: string | null;
          code?: string;
          created_at?: string;
          deadline_at?: string | null;
          difficulty?: string;
          finished_at?: string | null;
          host_id?: string;
          id?: string;
          is_locked?: boolean;
          lives?: number;
          mode?: string;
          mode_queue?: string[];
          question_ids?: Json;
          question_style?: string;
          round_no?: number;
          seed?: number;
          status?: string;
          total_rounds?: number;
        };
        Relationships: [
          {
            foreignKeyName: 'rooms_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'categories';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'rooms_host_id_fkey';
            columns: ['host_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: {
      question_health: {
        Row: {
          category_slug: string | null;
          id: string | null;
          reason: string | null;
          style: string | null;
          text: string | null;
        };
        Relationships: [];
      };
    };
    Functions: {
      add_bot: { Args: { p_room_id: string }; Returns: undefined };
      advance_next_mode: { Args: { p_room_id: string }; Returns: Json };
      apply_round_result: {
        Args: {
          p_expected_round: number;
          p_next_lives?: Json;
          p_next_status: string;
          p_room_id: string;
          p_score_deltas: Json;
        };
        Returns: boolean;
      };
      apply_round_start: {
        Args: {
          p_duration_ms: number;
          p_expected_round: number;
          p_expected_status: string;
          p_next_round: number;
          p_question_ids?: Json;
          p_read_ms: number;
          p_room_id: string;
          p_seed?: number;
        };
        Returns: {
          answers_open_at: string;
          deadline_at: string;
          server_now: string;
        }[];
      };
      apply_settings:
        | {
            Args: {
              p_answer_seconds: number;
              p_bot_level: string;
              p_category_id: string;
              p_difficulty: string;
              p_is_locked: boolean;
              p_lives: number;
              p_mode: string;
              p_question_style: string;
              p_room_id: string;
              p_total_rounds: number;
            };
            Returns: boolean;
          }
        | {
            Args: {
              p_answer_seconds: number;
              p_bot_level: string;
              p_category_id: string;
              p_difficulty: string;
              p_is_locked: boolean;
              p_lives: number;
              p_mode: string;
              p_mode_queue?: string[];
              p_question_style: string;
              p_room_id: string;
              p_total_rounds: number;
            };
            Returns: boolean;
          };
      create_room: { Args: { p_mode?: string }; Returns: Json };
      get_room_state: { Args: { p_room_id: string }; Returns: Json };
      heartbeat: { Args: { p_room_id: string }; Returns: undefined };
      is_room_member: { Args: { p_room_id: string }; Returns: boolean };
      is_team_member: {
        Args: { p_room_id: string; p_team: string };
        Returns: boolean;
      };
      join_room: { Args: { p_code: string }; Returns: Json };
      kick_player: {
        Args: { p_player_id: string; p_room_id: string };
        Returns: undefined;
      };
      leave_room: { Args: { p_room_id: string }; Returns: undefined };
      list_playable_question_ids:
        | {
            Args: {
              p_category_id?: string;
              p_difficulty?: string;
              p_style?: string;
            };
            Returns: {
              question_id: string;
              style: string;
            }[];
          }
        | {
            Args: {
              p_category_id: string;
              p_difficulty: string;
              p_mode: string;
              p_style: string;
            };
            Returns: {
              question_id: string;
              style: string;
            }[];
          };
      remove_bot: {
        Args: { p_player_id: string; p_room_id: string };
        Returns: undefined;
      };
      reset_room: { Args: { p_room_id: string }; Returns: Json };
      select_team: {
        Args: { p_room_id: string; p_team: string };
        Returns: undefined;
      };
      set_ready: {
        Args: { p_is_ready: boolean; p_room_id: string };
        Returns: undefined;
      };
      submit_answer: {
        Args: {
          p_choice_id: string;
          p_kind?: string;
          p_room_id: string;
          p_round_no: number;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema['CompositeTypes'] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
