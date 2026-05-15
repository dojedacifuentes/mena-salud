export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !key) {
    return {
      auth: {
        signInWithPassword: async () => ({ error: { message: 'Supabase no configurado' } }),
        signUp: async () => ({ error: { message: 'Supabase no configurado' } }),
        signOut: async () => ({}),
        getUser: async () => ({ data: { user: null } }),
      },
    } as never
  }

  const { createBrowserClient } = require('@supabase/ssr')
  return createBrowserClient(url, key)
}
