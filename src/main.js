import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { validateSupabaseConfig } from './config/supabase.js'
import testDatabaseConnection from './utils/testConnection.js'

// 验证Supabase配置
if (validateSupabaseConfig()) {
  console.log('Supabase配置验证通过')
  
  // 开发环境下测试数据库连接
  if (import.meta.env.DEV) {
    testDatabaseConnection().then(success => {
      if (success) {
        console.log('应用启动：数据库连接正常')
      }
    })
  }
} else {
  console.warn('Supabase配置不完整，部分功能可能无法使用')
}

createApp(App).use(router).mount('#app')