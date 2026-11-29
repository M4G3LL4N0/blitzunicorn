export const supabase = null

export function getSupabaseStatus() {
  return {
    enabled: false,
    reason: "Supabase is not required for the current BlitzUnicorn MVP."
  }
}
