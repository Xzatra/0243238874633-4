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
      admin_access_requests: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by: string | null
          email: string
          full_name: string | null
          id: string
          status: string
          user_id: string
        }
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          email: string
          full_name?: string | null
          id?: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          email?: string
          full_name?: string | null
          id?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      brief_draft_events: {
        Row: {
          action: string
          actor_email: string
          created_at: string
          draft_id: string
          id: string
          note: string | null
          version: number
        }
        Insert: {
          action: string
          actor_email: string
          created_at?: string
          draft_id: string
          id?: string
          note?: string | null
          version?: number
        }
        Update: {
          action?: string
          actor_email?: string
          created_at?: string
          draft_id?: string
          id?: string
          note?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "brief_draft_events_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "brief_drafts"
            referencedColumns: ["id"]
          },
        ]
      }
      brief_drafts: {
        Row: {
          admin_notes: string | null
          article_type: string | null
          attachments: Json
          audience: string[]
          body: string | null
          categories: string[]
          challenge: string
          client_cleared: boolean
          co_contributors: string | null
          confirmations: Json
          contributor_email: string
          contributor_name: string
          created_at: string
          cta: string | null
          deck: string
          department: string | null
          event_date: string | null
          headline: string
          id: string
          job_title: string | null
          key_takeaway: string | null
          keywords: string | null
          learn: string | null
          perspective: string | null
          perspective_detail: string | null
          photos: Json
          primary_category: string | null
          publish_deadline: string | null
          purpose: string | null
          reference: string | null
          review_notes: string | null
          secondary_categories: string[]
          solution: string
          sources: string | null
          sources_list: Json
          status: string
          submitted_at: string | null
          supports: string[]
          takeaway: string
          time_sensitive: boolean
          updated_at: string
          urgency_reason: string | null
          version: number
          why_now: string | null
          why_now_detail: string | null
          writing_mode: string | null
        }
        Insert: {
          admin_notes?: string | null
          article_type?: string | null
          attachments?: Json
          audience?: string[]
          body?: string | null
          categories?: string[]
          challenge: string
          client_cleared?: boolean
          co_contributors?: string | null
          confirmations?: Json
          contributor_email: string
          contributor_name: string
          created_at?: string
          cta?: string | null
          deck: string
          department?: string | null
          event_date?: string | null
          headline: string
          id?: string
          job_title?: string | null
          key_takeaway?: string | null
          keywords?: string | null
          learn?: string | null
          perspective?: string | null
          perspective_detail?: string | null
          photos?: Json
          primary_category?: string | null
          publish_deadline?: string | null
          purpose?: string | null
          reference?: string | null
          review_notes?: string | null
          secondary_categories?: string[]
          solution: string
          sources?: string | null
          sources_list?: Json
          status?: string
          submitted_at?: string | null
          supports?: string[]
          takeaway: string
          time_sensitive?: boolean
          updated_at?: string
          urgency_reason?: string | null
          version?: number
          why_now?: string | null
          why_now_detail?: string | null
          writing_mode?: string | null
        }
        Update: {
          admin_notes?: string | null
          article_type?: string | null
          attachments?: Json
          audience?: string[]
          body?: string | null
          categories?: string[]
          challenge?: string
          client_cleared?: boolean
          co_contributors?: string | null
          confirmations?: Json
          contributor_email?: string
          contributor_name?: string
          created_at?: string
          cta?: string | null
          deck?: string
          department?: string | null
          event_date?: string | null
          headline?: string
          id?: string
          job_title?: string | null
          key_takeaway?: string | null
          keywords?: string | null
          learn?: string | null
          perspective?: string | null
          perspective_detail?: string | null
          photos?: Json
          primary_category?: string | null
          publish_deadline?: string | null
          purpose?: string | null
          reference?: string | null
          review_notes?: string | null
          secondary_categories?: string[]
          solution?: string
          sources?: string | null
          sources_list?: Json
          status?: string
          submitted_at?: string | null
          supports?: string[]
          takeaway?: string
          time_sensitive?: boolean
          updated_at?: string
          urgency_reason?: string | null
          version?: number
          why_now?: string | null
          why_now_detail?: string | null
          writing_mode?: string | null
        }
        Relationships: []
      }
      ocean_brief_signup_limits: {
        Row: {
          attempts: number
          key: string
          window_start: string
        }
        Insert: {
          attempts?: number
          key: string
          window_start?: string
        }
        Update: {
          attempts?: number
          key?: string
          window_start?: string
        }
        Relationships: []
      }
      ocean_brief_subscribers: {
        Row: {
          consent_at: string
          consent_text: string
          created_at: string
          email: string
          id: string
          name: string
          source: string
        }
        Insert: {
          consent_at?: string
          consent_text: string
          created_at?: string
          email: string
          id?: string
          name: string
          source: string
        }
        Update: {
          consent_at?: string
          consent_text?: string
          created_at?: string
          email?: string
          id?: string
          name?: string
          source?: string
        }
        Relationships: []
      }
      project_briefs: {
        Row: {
          budget: string | null
          call_day: string | null
          call_timezone: string | null
          call_window: string | null
          company: string
          created_at: string
          description: string
          email: string
          id: string
          location: string
          name: string
          organisation_type: string
          phone: string | null
          project_type: string
          timeline: string
          wants_call: boolean
        }
        Insert: {
          budget?: string | null
          call_day?: string | null
          call_timezone?: string | null
          call_window?: string | null
          company: string
          created_at?: string
          description: string
          email: string
          id?: string
          location: string
          name: string
          organisation_type: string
          phone?: string | null
          project_type: string
          timeline: string
          wants_call?: boolean
        }
        Update: {
          budget?: string | null
          call_day?: string | null
          call_timezone?: string | null
          call_window?: string | null
          company?: string
          created_at?: string
          description?: string
          email?: string
          id?: string
          location?: string
          name?: string
          organisation_type?: string
          phone?: string | null
          project_type?: string
          timeline?: string
          wants_call?: boolean
        }
        Relationships: []
      }
      shared_documents: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          title: string
          updated_at: string
          url: string
        }
        Insert: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          title: string
          updated_at?: string
          url: string
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          title?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      social_submissions: {
        Row: {
          caption_linkedin: string | null
          caption_meta: string | null
          category_answers: Json
          confirm_before_publish: boolean
          content_type: string | null
          contributor_email: string
          contributor_feedback: string | null
          contributor_name: string
          created_at: string
          department: string | null
          event_date: string | null
          extra_context: string | null
          final_platforms: string[]
          id: string
          importance: string | null
          internal_notes: string | null
          location: string | null
          media: Json
          media_notes: string | null
          people: Json
          permission_confirmed: boolean
          permission_review: boolean
          permission_status: string | null
          platforms: string[]
          published_at: string | null
          reference: string | null
          scheduled_for: string | null
          selected_media: string[]
          significance: string | null
          significance_note: string | null
          status: string
          story: string | null
          submitted_at: string | null
          timing: string | null
          timing_date: string | null
          timing_reason: string | null
          updated_at: string
        }
        Insert: {
          caption_linkedin?: string | null
          caption_meta?: string | null
          category_answers?: Json
          confirm_before_publish?: boolean
          content_type?: string | null
          contributor_email: string
          contributor_feedback?: string | null
          contributor_name: string
          created_at?: string
          department?: string | null
          event_date?: string | null
          extra_context?: string | null
          final_platforms?: string[]
          id?: string
          importance?: string | null
          internal_notes?: string | null
          location?: string | null
          media?: Json
          media_notes?: string | null
          people?: Json
          permission_confirmed?: boolean
          permission_review?: boolean
          permission_status?: string | null
          platforms?: string[]
          published_at?: string | null
          reference?: string | null
          scheduled_for?: string | null
          selected_media?: string[]
          significance?: string | null
          significance_note?: string | null
          status?: string
          story?: string | null
          submitted_at?: string | null
          timing?: string | null
          timing_date?: string | null
          timing_reason?: string | null
          updated_at?: string
        }
        Update: {
          caption_linkedin?: string | null
          caption_meta?: string | null
          category_answers?: Json
          confirm_before_publish?: boolean
          content_type?: string | null
          contributor_email?: string
          contributor_feedback?: string | null
          contributor_name?: string
          created_at?: string
          department?: string | null
          event_date?: string | null
          extra_context?: string | null
          final_platforms?: string[]
          id?: string
          importance?: string | null
          internal_notes?: string | null
          location?: string | null
          media?: Json
          media_notes?: string | null
          people?: Json
          permission_confirmed?: boolean
          permission_review?: boolean
          permission_status?: string | null
          platforms?: string[]
          published_at?: string | null
          reference?: string | null
          scheduled_for?: string | null
          selected_media?: string[]
          significance?: string | null
          significance_note?: string | null
          status?: string
          story?: string | null
          submitted_at?: string | null
          timing?: string | null
          timing_date?: string | null
          timing_reason?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      specialist_requests: {
        Row: {
          created_at: string
          description: string
          email: string
          id: string
          location: string
          name: string
          preferred_time: string
        }
        Insert: {
          created_at?: string
          description: string
          email: string
          id?: string
          location: string
          name: string
          preferred_time: string
        }
        Update: {
          created_at?: string
          description?: string
          email?: string
          id?: string
          location?: string
          name?: string
          preferred_time?: string
        }
        Relationships: []
      }
      team_members: {
        Row: {
          brief: string | null
          created_at: string
          department: string | null
          first_name: string
          id: string
          is_leadership: boolean
          known_by: string | null
          last_name: string
          photo_url: string | null
          region: string
          show_on_site: boolean
          sort_order: number
          title: string
        }
        Insert: {
          brief?: string | null
          created_at?: string
          department?: string | null
          first_name: string
          id?: string
          is_leadership?: boolean
          known_by?: string | null
          last_name: string
          photo_url?: string | null
          region: string
          show_on_site?: boolean
          sort_order?: number
          title: string
        }
        Update: {
          brief?: string | null
          created_at?: string
          department?: string | null
          first_name?: string
          id?: string
          is_leadership?: boolean
          known_by?: string | null
          last_name?: string
          photo_url?: string | null
          region?: string
          show_on_site?: boolean
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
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
      capture_ocean_brief_subscriber: {
        Args: {
          p_consent_text: string
          p_email: string
          p_name: string
          p_rate_key: string
          p_source: string
        }
        Returns: undefined
      }
      decide_admin_access: {
        Args: { _decision: string; _request_id: string }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_owner: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin"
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
      app_role: ["admin"],
    },
  },
} as const
