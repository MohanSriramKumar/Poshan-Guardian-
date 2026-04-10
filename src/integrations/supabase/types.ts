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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      announcements: {
        Row: {
          centre_id: string | null
          created_at: string
          created_by: string
          id: string
          message: string
          target_role: Database["public"]["Enums"]["app_role"] | null
          title: string
        }
        Insert: {
          centre_id?: string | null
          created_at?: string
          created_by: string
          id?: string
          message: string
          target_role?: Database["public"]["Enums"]["app_role"] | null
          title: string
        }
        Update: {
          centre_id?: string | null
          created_at?: string
          created_by?: string
          id?: string
          message?: string
          target_role?: Database["public"]["Enums"]["app_role"] | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcements_centre_id_fkey"
            columns: ["centre_id"]
            isOneToOne: false
            referencedRelation: "centres"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance: {
        Row: {
          centre_id: string
          child_id: string
          created_at: string
          date: string
          id: string
          marked_by: string | null
          present: boolean
        }
        Insert: {
          centre_id: string
          child_id: string
          created_at?: string
          date?: string
          id?: string
          marked_by?: string | null
          present?: boolean
        }
        Update: {
          centre_id?: string
          child_id?: string
          created_at?: string
          date?: string
          id?: string
          marked_by?: string | null
          present?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "attendance_centre_id_fkey"
            columns: ["centre_id"]
            isOneToOne: false
            referencedRelation: "centres"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
        ]
      }
      budget_allocations: {
        Row: {
          allocated: number
          category: string
          centre_id: string | null
          created_at: string
          financial_year: string
          id: string
          updated_at: string
          used: number
        }
        Insert: {
          allocated?: number
          category: string
          centre_id?: string | null
          created_at?: string
          financial_year: string
          id?: string
          updated_at?: string
          used?: number
        }
        Update: {
          allocated?: number
          category?: string
          centre_id?: string | null
          created_at?: string
          financial_year?: string
          id?: string
          updated_at?: string
          used?: number
        }
        Relationships: [
          {
            foreignKeyName: "budget_allocations_centre_id_fkey"
            columns: ["centre_id"]
            isOneToOne: false
            referencedRelation: "centres"
            referencedColumns: ["id"]
          },
        ]
      }
      centres: {
        Row: {
          address: string | null
          aww_id: string | null
          created_at: string
          district: string | null
          id: string
          name: string
          supervisor_id: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          aww_id?: string | null
          created_at?: string
          district?: string | null
          id?: string
          name: string
          supervisor_id?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          aww_id?: string | null
          created_at?: string
          district?: string | null
          id?: string
          name?: string
          supervisor_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      children: {
        Row: {
          aadhaar_number: string | null
          address: string | null
          centre_id: string | null
          created_at: string
          date_of_birth: string
          full_name: string
          gender: string
          guardian_name: string | null
          id: string
          mobile_number: string | null
          parent_id: string | null
          photo_url: string | null
          updated_at: string
        }
        Insert: {
          aadhaar_number?: string | null
          address?: string | null
          centre_id?: string | null
          created_at?: string
          date_of_birth: string
          full_name: string
          gender: string
          guardian_name?: string | null
          id?: string
          mobile_number?: string | null
          parent_id?: string | null
          photo_url?: string | null
          updated_at?: string
        }
        Update: {
          aadhaar_number?: string | null
          address?: string | null
          centre_id?: string | null
          created_at?: string
          date_of_birth?: string
          full_name?: string
          gender?: string
          guardian_name?: string | null
          id?: string
          mobile_number?: string | null
          parent_id?: string | null
          photo_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "children_centre_id_fkey"
            columns: ["centre_id"]
            isOneToOne: false
            referencedRelation: "centres"
            referencedColumns: ["id"]
          },
        ]
      }
      feedback: {
        Row: {
          centre_id: string | null
          created_at: string
          from_user: string
          id: string
          message: string
          status: string
          subject: string
          to_user: string | null
          updated_at: string
        }
        Insert: {
          centre_id?: string | null
          created_at?: string
          from_user: string
          id?: string
          message: string
          status?: string
          subject: string
          to_user?: string | null
          updated_at?: string
        }
        Update: {
          centre_id?: string | null
          created_at?: string
          from_user?: string
          id?: string
          message?: string
          status?: string
          subject?: string
          to_user?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "feedback_centre_id_fkey"
            columns: ["centre_id"]
            isOneToOne: false
            referencedRelation: "centres"
            referencedColumns: ["id"]
          },
        ]
      }
      growth_records: {
        Row: {
          bmi: number | null
          child_id: string
          height_cm: number | null
          id: string
          muac_cm: number | null
          recorded_at: string
          recorded_by: string | null
          weight_kg: number | null
        }
        Insert: {
          bmi?: number | null
          child_id: string
          height_cm?: number | null
          id?: string
          muac_cm?: number | null
          recorded_at?: string
          recorded_by?: string | null
          weight_kg?: number | null
        }
        Update: {
          bmi?: number | null
          child_id?: string
          height_cm?: number | null
          id?: string
          muac_cm?: number | null
          recorded_at?: string
          recorded_by?: string | null
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "growth_records_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
        ]
      }
      meals: {
        Row: {
          centre_id: string
          created_at: string
          date: string
          id: string
          items: string | null
          meal_type: string
          recorded_by: string | null
          servings: number | null
        }
        Insert: {
          centre_id: string
          created_at?: string
          date?: string
          id?: string
          items?: string | null
          meal_type: string
          recorded_by?: string | null
          servings?: number | null
        }
        Update: {
          centre_id?: string
          created_at?: string
          date?: string
          id?: string
          items?: string | null
          meal_type?: string
          recorded_by?: string | null
          servings?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "meals_centre_id_fkey"
            columns: ["centre_id"]
            isOneToOne: false
            referencedRelation: "centres"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_reports: {
        Row: {
          aww_user_id: string
          category: string
          centre_id: string | null
          created_at: string
          description: string | null
          id: string
          photo_urls: string[] | null
          report_month: number
          report_year: number
          reviewer_id: string | null
          reviewer_notes: string | null
          score: number | null
          status: string
          updated_at: string
        }
        Insert: {
          aww_user_id: string
          category: string
          centre_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          photo_urls?: string[] | null
          report_month: number
          report_year: number
          reviewer_id?: string | null
          reviewer_notes?: string | null
          score?: number | null
          status?: string
          updated_at?: string
        }
        Update: {
          aww_user_id?: string
          category?: string
          centre_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          photo_urls?: string[] | null
          report_month?: number
          report_year?: number
          reviewer_id?: string | null
          reviewer_notes?: string | null
          score?: number | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "monthly_reports_centre_id_fkey"
            columns: ["centre_id"]
            isOneToOne: false
            referencedRelation: "centres"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          centre_id: string | null
          created_at: string
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          centre_id?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          centre_id?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vaccinations: {
        Row: {
          child_id: string
          created_at: string
          date_given: string | null
          dose_number: number
          due_date: string | null
          given_by: string | null
          id: string
          vaccine_name: string
        }
        Insert: {
          child_id: string
          created_at?: string
          date_given?: string | null
          dose_number?: number
          due_date?: string | null
          given_by?: string | null
          id?: string
          vaccine_name: string
        }
        Update: {
          child_id?: string
          created_at?: string
          date_given?: string | null
          dose_number?: number
          due_date?: string | null
          given_by?: string | null
          id?: string
          vaccine_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "vaccinations_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      assign_user_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "parent" | "aww" | "supervisor" | "cdpo"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["parent", "aww", "supervisor", "cdpo"],
    },
  },
} as const
