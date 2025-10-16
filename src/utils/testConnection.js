import { testConnection } from '../config/supabase.js'

// 测试数据库连接
export const testDatabaseConnection = async () => {
  console.log('正在测试Supabase数据库连接...')
  
  try {
    const isConnected = await testConnection()
    
    if (isConnected) {
      console.log('✅ 数据库连接成功！')
      return true
    } else {
      console.log('❌ 数据库连接失败，请检查配置')
      return false
    }
  } catch (error) {
    console.error('连接测试异常:', error)
    return false
  }
}

// 导出测试函数供全局使用
window.testDbConnection = testDatabaseConnection

export default testDatabaseConnection