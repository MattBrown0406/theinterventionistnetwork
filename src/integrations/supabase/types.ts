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
      contact_submissions: {
        Row: {
          created_at: string
          email: string
          id: string
          inquiry_type: string
          message: string
          name: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          inquiry_type: string
          message: string
          name: string
          phone?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          inquiry_type?: string
          message?: string
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      family_intakes: {
        Row: {
          approximate_age: string
          created_at: string
          description: string | null
          email: string
          first_name: string
          id: string
          phone: string
          primary_concern: string
          relationship: string
          their_state: string | null
          urgency: string
          your_state: string
        }
        ComputedFields: never
        Insert: {
          approximate_age: string
          created_at?: string
          description?: string | null
          email: string
          first_name: string
          id?: string
          phone: string
          primary_concern: string
          relationship: string
          their_state?: string | null
          urgency: string
          your_state: string
        }
        Update: {
          approximate_age?: string
          created_at?: string
          description?: string | null
          email?: string
          first_name?: string
          id?: string
          phone?: string
          primary_concern?: string
          relationship?: string
          their_state?: string | null
          urgency?: string
          your_state?: string
        }
        Relationships: []
      }
      forum_categories: {
        Row: {
          created_at: string
          description: string
          icon: string
          id: string
          name: string
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          icon?: string
          id?: string
          name: string
          slug: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          description?: string
          icon?: string
          id?: string
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      forum_replies: {
        Row: {
          author_email: string
          author_name: string
          body: string
          created_at: string
          id: string
          thread_id: string
        }
        ComputedFields: never
        Insert: {
          author_email: string
          author_name: string
          body: string
          created_at?: string
          id?: string
          thread_id: string
        }
        Update: {
          author_email?: string
          author_name?: string
          body?: string
          created_at?: string
          id?: string
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_replies_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "forum_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_threads: {
        Row: {
          author_email: string
          author_name: string
          body: string
          category_id: string
          created_at: string
          id: string
          is_locked: boolean
          is_pinned: boolean
          last_reply_at: string | null
          reply_count: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_email: string
          author_name: string
          body: string
          category_id: string
          created_at?: string
          id?: string
          is_locked?: boolean
          is_pinned?: boolean
          last_reply_at?: string | null
          reply_count?: number
          title: string
          updated_at?: string
        }
        Update: {
          author_email?: string
          author_name?: string
          body?: string
          category_id?: string
          created_at?: string
          id?: string
          is_locked?: boolean
          is_pinned?: boolean
          last_reply_at?: string | null
          reply_count?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_threads_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "forum_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      interventionist_click_events: {
        Row: {
          click_type: string
          created_at: string
          id: string
          interventionist_id: string
          referrer: string | null
          slug: string
          source_path: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          click_type: string
          created_at?: string
          id?: string
          interventionist_id: string
          referrer?: string | null
          slug: string
          source_path?: string | null
          user_agent?: string | null
        }
        Update: {
          click_type?: string
          created_at?: string
          id?: string
          interventionist_id?: string
          referrer?: string | null
          slug?: string
          source_path?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "interventionist_click_events_interventionist_id_fkey"
            columns: ["interventionist_id"]
            isOneToOne: false
            referencedRelation: "interventionist_click_stats"
            referencedColumns: ["interventionist_id"]
          },
          {
            foreignKeyName: "interventionist_click_events_interventionist_id_fkey"
            columns: ["interventionist_id"]
            isOneToOne: false
            referencedRelation: "interventionists"
            referencedColumns: ["id"]
          },
        ]
      }
      interventionists: {
        Row: {
          accepting_cases: boolean
          approach: string
          bio: string
          certifications: string[]
          created_at: string
          credentials: string
          email: string | null
          endorsements: string[]
          featured: boolean
          full_bio: string
          id: string
          languages: string[]
          name: string
          offers_case_management: boolean
          offers_hourly_coaching: boolean
          phone: string | null
          photo_url: string | null
          quote: string
          region: string
          slug: string
          specialties: string[]
          states_served: string[]
          video_url: string | null
          website: string | null
          willing_to_travel_internationally: boolean
          years_experience: number
        }
        ComputedFields: never
        Insert: {
          accepting_cases?: boolean
          approach?: string
          bio?: string
          certifications?: string[]
          created_at?: string
          credentials?: string
          email?: string | null
          endorsements?: string[]
          featured?: boolean
          full_bio?: string
          id?: string
          languages?: string[]
          name: string
          offers_case_management?: boolean
          offers_hourly_coaching?: boolean
          phone?: string | null
          photo_url?: string | null
          quote?: string
          region?: string
          slug: string
          specialties?: string[]
          states_served?: string[]
          video_url?: string | null
          website?: string | null
          willing_to_travel_internationally?: boolean
          years_experience?: number
        }
        Update: {
          accepting_cases?: boolean
          approach?: string
          bio?: string
          certifications?: string[]
          created_at?: string
          credentials?: string
          email?: string | null
          endorsements?: string[]
          featured?: boolean
          full_bio?: string
          id?: string
          languages?: string[]
          name?: string
          offers_case_management?: boolean
          offers_hourly_coaching?: boolean
          phone?: string | null
          photo_url?: string | null
          quote?: string
          region?: string
          slug?: string
          specialties?: string[]
          states_served?: string[]
          video_url?: string | null
          website?: string | null
          willing_to_travel_internationally?: boolean
          years_experience?: number
        }
        Relationships: []
      }
      membership_applications: {
        Row: {
          admin_notes: string | null
          business_name: string | null
          business_state: string | null
          cert_other: string | null
          certifications: string[]
          coupon_code: string | null
          created_at: string
          email: string
          full_name: string
          hear_about: string | null
          id: string
          languages: string[]
          no_referral_fees: boolean
          offers_case_management: boolean
          offers_hourly_coaching: boolean
          phone: string
          practice_description: string
          reviewed_at: string | null
          specialties: string[]
          states_served: string[]
          status: string
          tier_interest: string
          website_url: string | null
          welcome_email_sent_at: string | null
          willing_to_travel_internationally: boolean
          years_experience: number
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          business_name?: string | null
          business_state?: string | null
          cert_other?: string | null
          certifications?: string[]
          coupon_code?: string | null
          created_at?: string
          email: string
          full_name: string
          hear_about?: string | null
          id?: string
          languages?: string[]
          no_referral_fees?: boolean
          offers_case_management?: boolean
          offers_hourly_coaching?: boolean
          phone: string
          practice_description: string
          reviewed_at?: string | null
          specialties?: string[]
          states_served?: string[]
          status?: string
          tier_interest: string
          website_url?: string | null
          welcome_email_sent_at?: string | null
          willing_to_travel_internationally?: boolean
          years_experience: number
        }
        Update: {
          admin_notes?: string | null
          business_name?: string | null
          business_state?: string | null
          cert_other?: string | null
          certifications?: string[]
          coupon_code?: string | null
          created_at?: string
          email?: string
          full_name?: string
          hear_about?: string | null
          id?: string
          languages?: string[]
          no_referral_fees?: boolean
          offers_case_management?: boolean
          offers_hourly_coaching?: boolean
          phone?: string
          practice_description?: string
          reviewed_at?: string | null
          specialties?: string[]
          states_served?: string[]
          status?: string
          tier_interest?: string
          website_url?: string | null
          welcome_email_sent_at?: string | null
          willing_to_travel_internationally?: boolean
          years_experience?: number
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      training_materials: {
        Row: {
          access_tier: string
          category: string
          content: string | null
          created_at: string
          description: string
          file_url: string | null
          id: string
          sort_order: number
          status: string
          tag: string
          title: string
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          access_tier?: string
          category?: string
          content?: string | null
          created_at?: string
          description?: string
          file_url?: string | null
          id?: string
          sort_order?: number
          status?: string
          tag?: string
          title: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          access_tier?: string
          category?: string
          content?: string | null
          created_at?: string
          description?: string
          file_url?: string | null
          id?: string
          sort_order?: number
          status?: string
          tag?: string
          title?: string
          updated_at?: string
          video_url?: string | null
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
        ComputedFields: never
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
      interventionist_click_stats: {
        Row: {
          card_match_clicks: number | null
          card_profile_clicks: number | null
          card_total_clicks: number | null
          interventionist_id: string | null
          last_click_at: string | null
          name: string | null
          profile_email_clicks: number | null
          profile_match_clicks: number | null
          profile_phone_clicks: number | null
          profile_website_clicks: number | null
          slug: string | null
          total_clicks: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_interventionist_monthly_click_summary: {
        Args: { target_month?: string }
        Returns: {
          card_match_clicks: number
          card_profile_clicks: number
          card_total_clicks: number
          email: string
          interventionist_id: string
          month_end: string
          month_start: string
          name: string
          profile_email_clicks: number
          profile_match_clicks: number
          profile_phone_clicks: number
          profile_website_clicks: number
          slug: string
          total_clicks: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
