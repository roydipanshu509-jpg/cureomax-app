export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      organizations: {
        Row: {
          id: string; name: string; specialty: string | null;
          phone: string | null; whatsapp: string | null; email: string | null;
          address: string | null; city: string | null; logo_url: string | null;
          plan: string; settings: Json; created_at: string; updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["organizations"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["organizations"]["Insert"]>;
      };
      profiles: {
        Row: {
          id: string; org_id: string | null; full_name: string | null;
          email: string | null; phone: string | null;
          role: "owner" | "doctor" | "receptionist" | "billing";
          avatar_url: string | null; is_active: boolean; created_at: string; updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["profiles"]["Row"], "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
      patients: {
        Row: {
          id: string; org_id: string; name: string; phone: string;
          whatsapp: string | null; email: string | null; age: number | null;
          gender: string | null; address: string | null; city: string | null;
          chief_complaint: string | null; referring_doctor: string | null;
          status: string; risk_flag: boolean; consent_given: boolean;
          consent_at: string | null; created_at: string; updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["patients"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["patients"]["Insert"]>;
      };
      appointments: {
        Row: {
          id: string; org_id: string; patient_id: string; doctor_id: string | null;
          scheduled_at: string; duration_mins: number; type: string; status: string;
          chief_complaint: string | null; notes: string | null;
          confirmed_at: string | null; created_at: string; updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["appointments"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["appointments"]["Insert"]>;
      };
      visit_notes: {
        Row: {
          id: string; org_id: string; patient_id: string; appointment_id: string | null;
          doctor_id: string; subjective: string | null; objective: string | null;
          assessment: string | null; plan: string | null; ai_draft: Json | null;
          input_text: string | null; status: string; approved_at: string | null;
          approved_by: string | null; disclaimer_shown: boolean;
          created_at: string; updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["visit_notes"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["visit_notes"]["Insert"]>;
      };
      follow_ups: {
        Row: {
          id: string; org_id: string; patient_id: string; appointment_id: string | null;
          type: string; scheduled_at: string; message: string; channel: string;
          status: string; pain_score: number | null; response_text: string | null;
          sent_at: string | null; responded_at: string | null; created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["follow_ups"]["Row"], "id" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["follow_ups"]["Insert"]>;
      };
      pain_scores: {
        Row: { id: string; org_id: string; patient_id: string; score: number; recorded_at: string; source: string; };
        Insert: Omit<Database["public"]["Tables"]["pain_scores"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["pain_scores"]["Insert"]>;
      };
      invoices: {
        Row: {
          id: string; org_id: string; patient_id: string; appointment_id: string | null;
          invoice_no: string | null; amount: number; currency: string; status: string;
          due_date: string | null; paid_at: string | null; payment_method: string | null;
          notes: string | null; created_at: string; updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["invoices"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["invoices"]["Insert"]>;
      };
    };
  };
}
