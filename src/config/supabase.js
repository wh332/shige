// Supabase配置
export const supabaseConfig = {
  url: import.meta.env.VITE_SUPABASE_URL,
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
  serviceRoleKey: import.meta.env.SUPABASE_SERVICE_ROLE_KEY
}

// 验证配置
export const validateSupabaseConfig = () => {
  if (!supabaseConfig.url || !supabaseConfig.anonKey) {
    console.warn('Supabase配置不完整，请检查环境变量')
    return false
  }
  return true
}