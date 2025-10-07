import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { useAuth, useSession, useUser } from "@clerk/clerk-expo";

const supabaseUrl = "https://arhodpdnrjyzvfuaudtm.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFyaG9kcGRucmp5enZmdWF1ZHRtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYzMjQ2MzAsImV4cCI6MjA3MTkwMDYzMH0.pUMNdmn7Xcb8HnCoOa_Z9djcO8T-E0-CIdLDvrhqBvA";

export const useSupabase = () => {
  const { getToken } = useAuth();

  return createClient(supabaseUrl, supabaseAnonKey, {
    accessToken: async () => getToken() ?? null,
  });
};
