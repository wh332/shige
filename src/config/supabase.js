import { createClient } from '@supabase/supabase-js'

// Supabase配置
export const supabaseConfig = {
  url: import.meta.env.VITE_SUPABASE_URL,
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
  serviceRoleKey: import.meta.env.SUPABASE_SERVICE_ROLE_KEY
}

// 创建Supabase客户端实例
export const supabase = createClient(
  supabaseConfig.url,
  supabaseConfig.anonKey
)

// 创建服务端Supabase客户端实例（用于需要更高权限的操作）
export const supabaseAdmin = createClient(
  supabaseConfig.url,
  supabaseConfig.serviceRoleKey
)

// 验证配置
export const validateSupabaseConfig = () => {
  if (!supabaseConfig.url || !supabaseConfig.anonKey) {
    console.warn('Supabase配置不完整，请检查环境变量')
    return false
  }
  return true
}

// 测试数据库连接
export const testConnection = async () => {
  try {
    const { data, error } = await supabase.from('poems').select('count')
    if (error) {
      console.error('数据库连接测试失败:', error)
      return false
    }
    console.log('数据库连接测试成功')
    return true
  } catch (error) {
    console.error('连接测试异常:', error)
    return false
  }
}