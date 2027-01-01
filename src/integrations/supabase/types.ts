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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      approved_products: {
        Row: {
          amnestyp: string | null
          anvandningsomraden: string | null
          behorighets_klass: string | null
          created_at: string
          far_anvandas_tom: string | null
          foretag: string | null
          funktion_produkttyp: string | null
          godkand_tom: string | null
          godkannandet_upphorde: string | null
          huvudgrupp: string | null
          id: string
          kandidatamnen: string | null
          lagriskami: string | null
          lagriskprodukt: string | null
          objekttyp: string | null
          ombud: string | null
          produktkod: string | null
          produktnamn: string | null
          registreringsnummer: string | null
          verksamma_amnen: string | null
        }
        Insert: {
          amnestyp?: string | null
          anvandningsomraden?: string | null
          behorighets_klass?: string | null
          created_at?: string
          far_anvandas_tom?: string | null
          foretag?: string | null
          funktion_produkttyp?: string | null
          godkand_tom?: string | null
          godkannandet_upphorde?: string | null
          huvudgrupp?: string | null
          id?: string
          kandidatamnen?: string | null
          lagriskami?: string | null
          lagriskprodukt?: string | null
          objekttyp?: string | null
          ombud?: string | null
          produktkod?: string | null
          produktnamn?: string | null
          registreringsnummer?: string | null
          verksamma_amnen?: string | null
        }
        Update: {
          amnestyp?: string | null
          anvandningsomraden?: string | null
          behorighets_klass?: string | null
          created_at?: string
          far_anvandas_tom?: string | null
          foretag?: string | null
          funktion_produkttyp?: string | null
          godkand_tom?: string | null
          godkannandet_upphorde?: string | null
          huvudgrupp?: string | null
          id?: string
          kandidatamnen?: string | null
          lagriskami?: string | null
          lagriskprodukt?: string | null
          objekttyp?: string | null
          ombud?: string | null
          produktkod?: string | null
          produktnamn?: string | null
          registreringsnummer?: string | null
          verksamma_amnen?: string | null
        }
        Relationships: []
      }
      equipment: {
        Row: {
          created_at: string
          id: string
          last_calibration_date: string | null
          model: string | null
          name: string
          notes: string | null
          nozzle_type: string | null
          tank_volume_liters: number | null
          type: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          last_calibration_date?: string | null
          model?: string | null
          name: string
          notes?: string | null
          nozzle_type?: string | null
          tank_volume_liters?: number | null
          type?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_calibration_date?: string | null
          model?: string | null
          name?: string
          notes?: string | null
          nozzle_type?: string | null
          tank_volume_liters?: number | null
          type?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      fields: {
        Row: {
          area_hectares: number | null
          block_id: string | null
          created_at: string
          crop: string | null
          crop_code: string | null
          id: string
          name: string
          notes: string | null
          polygon_data: Json | null
          updated_at: string
          user_id: string
        }
        Insert: {
          area_hectares?: number | null
          block_id?: string | null
          created_at?: string
          crop?: string | null
          crop_code?: string | null
          id?: string
          name: string
          notes?: string | null
          polygon_data?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          area_hectares?: number | null
          block_id?: string | null
          created_at?: string
          crop?: string | null
          crop_code?: string | null
          id?: string
          name?: string
          notes?: string | null
          polygon_data?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      journal_entries: {
        Row: {
          adapted_buffer_zone: string | null
          bbch_stage: string | null
          bee_hazardous: boolean
          created_at: string
          driver_name: string | null
          end_time: string | null
          eppo_code: string | null
          equipment_id: string | null
          field_id: string | null
          fixed_buffer_zone: string | null
          humidity_percent: number | null
          id: string
          notes: string | null
          purpose: string | null
          start_time: string | null
          status: string | null
          temperature_c: number | null
          treated_area_hectares: number | null
          treatment_date: string
          updated_at: string
          user_id: string
          water_volume_l_ha: number | null
          wind_direction: string | null
          wind_speed_ms: number | null
        }
        Insert: {
          adapted_buffer_zone?: string | null
          bbch_stage?: string | null
          bee_hazardous?: boolean
          created_at?: string
          driver_name?: string | null
          end_time?: string | null
          eppo_code?: string | null
          equipment_id?: string | null
          field_id?: string | null
          fixed_buffer_zone?: string | null
          humidity_percent?: number | null
          id?: string
          notes?: string | null
          purpose?: string | null
          start_time?: string | null
          status?: string | null
          temperature_c?: number | null
          treated_area_hectares?: number | null
          treatment_date?: string
          updated_at?: string
          user_id: string
          water_volume_l_ha?: number | null
          wind_direction?: string | null
          wind_speed_ms?: number | null
        }
        Update: {
          adapted_buffer_zone?: string | null
          bbch_stage?: string | null
          bee_hazardous?: boolean
          created_at?: string
          driver_name?: string | null
          end_time?: string | null
          eppo_code?: string | null
          equipment_id?: string | null
          field_id?: string | null
          fixed_buffer_zone?: string | null
          humidity_percent?: number | null
          id?: string
          notes?: string | null
          purpose?: string | null
          start_time?: string | null
          status?: string | null
          temperature_c?: number | null
          treated_area_hectares?: number | null
          treatment_date?: string
          updated_at?: string
          user_id?: string
          water_volume_l_ha?: number | null
          wind_direction?: string | null
          wind_speed_ms?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "journal_entries_equipment_id_fkey"
            columns: ["equipment_id"]
            isOneToOne: false
            referencedRelation: "equipment"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journal_entries_field_id_fkey"
            columns: ["field_id"]
            isOneToOne: false
            referencedRelation: "fields"
            referencedColumns: ["id"]
          },
        ]
      }
      journal_entry_products: {
        Row: {
          created_at: string
          dose: number | null
          dose_unit: string | null
          id: string
          journal_entry_id: string
          product_id: string | null
          product_name: string
          registration_number: string | null
          waiting_period_days: number | null
        }
        Insert: {
          created_at?: string
          dose?: number | null
          dose_unit?: string | null
          id?: string
          journal_entry_id: string
          product_id?: string | null
          product_name: string
          registration_number?: string | null
          waiting_period_days?: number | null
        }
        Update: {
          created_at?: string
          dose?: number | null
          dose_unit?: string | null
          id?: string
          journal_entry_id?: string
          product_id?: string | null
          product_name?: string
          registration_number?: string | null
          waiting_period_days?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "journal_entry_products_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journal_entry_products_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          active_substance: string | null
          created_at: string
          id: string
          name: string
          notes: string | null
          registration_number: string | null
          type: string | null
          unit: string | null
          updated_at: string
          user_id: string
          waiting_period_days: number | null
        }
        Insert: {
          active_substance?: string | null
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          registration_number?: string | null
          type?: string | null
          unit?: string | null
          updated_at?: string
          user_id: string
          waiting_period_days?: number | null
        }
        Update: {
          active_substance?: string | null
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          registration_number?: string | null
          type?: string | null
          unit?: string | null
          updated_at?: string
          user_id?: string
          waiting_period_days?: number | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          has_seen_welcome: boolean
          id: string
          organization_name: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          full_name?: string | null
          has_seen_welcome?: boolean
          id: string
          organization_name?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_name?: string | null
          has_seen_welcome?: boolean
          id?: string
          organization_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: string | null
        }
        Insert: {
          key: string
          updated_at?: string
          value?: string | null
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string | null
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
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
