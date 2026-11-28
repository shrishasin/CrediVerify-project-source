export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      application_documents: {
        Row: {
          application_id: string
          category: string
          created_at: string
          file_name: string
          file_path: string
          file_type: string | null
          id: string
          user_id: string
        }
        Insert: {
          application_id: string
          category: string
          created_at?: string
          file_name: string
          file_path: string
          file_type?: string | null
          id?: string
          user_id: string
        }
        Update: {
          application_id?: string
          category?: string
          created_at?: string
          file_name?: string
          file_path?: string
          file_type?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "application_documents_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          aadhaar: string | null
          address: string | null
          age: string | null
          bank_years: string | null
          created_at: string
          electricity: string | null
          emi: string | null
          employment: string | null
          employment_other: string | null
          experience: string | null
          full_name: string
          id: string
          income: string | null
          loans: string | null
          mobile: string | null
          recharge: string | null
          savings: string | null
          updated_at: string
          user_id: string
          water: string | null
        }
        Insert: {
          aadhaar?: string | null
          address?: string | null
          age?: string | null
          bank_years?: string | null
          created_at?: string
          electricity?: string | null
          emi?: string | null
          employment?: string | null
          employment_other?: string | null
          experience?: string | null
          full_name?: string
          id?: string
          income?: string | null
          loans?: string | null
          mobile?: string | null
          recharge?: string | null
          savings?: string | null
          updated_at?: string
          user_id: string
          water?: string | null
        }
        Update: {
          aadhaar?: string | null
          address?: string | null
          age?: string | null
          bank_years?: string | null
          created_at?: string
          electricity?: string | null
          emi?: string | null
          employment?: string | null
          employment_other?: string | null
          experience?: string | null
          full_name?: string
          id?: string
          income?: string | null
          loans?: string | null
          mobile?: string | null
          recharge?: string | null
          savings?: string | null
          updated_at?: string
          user_id?: string
          water?: string | null
        }
        Relationships: []
      }
      credit_scores: {
        Row: {
          application_id: string
          banking_score: number
          created_at: string
          employment_score: number
          id: string
          income_score: number
          loan_amount: string | null
          risk_level: string
          status: string
          total_score: number
          user_id: string
          utility_score: number
        }
        Insert: {
          application_id: string
          banking_score: number
          created_at?: string
          employment_score: number
          id?: string
          income_score: number
          loan_amount?: string | null
          risk_level?: string
          status?: string
          total_score: number
          user_id: string
          utility_score: number
        }
        Update: {
          application_id?: string
          banking_score?: number
          created_at?: string
          employment_score?: number
          id?: string
          income_score?: number
          loan_amount?: string | null
          risk_level?: string
          status?: string
          total_score?: number
          user_id?: string
          utility_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "credit_scores_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          aadhaar: string
          created_at: string
          dob: string
          first_name: string
          id: string
          last_name: string | null
          mobile: string
          updated_at: string
          user_id: string
        }
        Insert: {
          aadhaar: string
          created_at?: string
          dob: string
          first_name: string
          id?: string
          last_name?: string | null
          mobile: string
          updated_at?: string
          user_id: string
        }
        Update: {
          aadhaar?: string
          created_at?: string
          dob?: string
          first_name?: string
          id?: string
          last_name?: string | null
          mobile?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
