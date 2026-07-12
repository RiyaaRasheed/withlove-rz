import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});

export type Invitee = {
  id: string;
  name: string;
  slug: string | null;
  phone: string | null;
  rsvp: "pending" | "attending" | "declined";
  guest_count: number;
  responded_at: string | null;
  created_at: string;
};
