import { supabase } from '../config/supabase.js'

// 诗歌数据服务
export class PoetryService {
  
  // 获取所有诗歌
  static async getAllPoems() {
    try {
      const { data, error } = await supabase
        .from('poems')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      return data || []
    } catch (error) {
      console.error('获取诗歌列表失败:', error)
      return []
    }
  }

  // 根据ID获取诗歌详情
  static async getPoemById(id) {
    try {
      const { data, error } = await supabase
        .from('poems')
        .select('*')
        .eq('id', id)
        .single()
      
      if (error) throw error
      return data
    } catch (error) {
      console.error('获取诗歌详情失败:', error)
      return null
    }
  }

  // 搜索诗歌
  static async searchPoems(query) {
    try {
      const { data, error } = await supabase
        .from('poems')
        .select('*')
        .or(`title.ilike.%${query}%,author.ilike.%${query}%,content.ilike.%${query}%`)
      
      if (error) throw error
      return data || []
    } catch (error) {
      console.error('搜索诗歌失败:', error)
      return []
    }
  }

  // 按朝代筛选诗歌
  static async getPoemsByDynasty(dynasty) {
    try {
      const { data, error } = await supabase
        .from('poems')
        .select('*')
        .eq('dynasty', dynasty)
        .order('created_at', { ascending: false })
      
      if (error) throw error
      return data || []
    } catch (error) {
      console.error('按朝代筛选诗歌失败:', error)
      return []
    }
  }

  // 添加新诗歌
  static async addPoem(poemData) {
    try {
      const { data, error } = await supabase
        .from('poems')
        .insert([poemData])
        .select()
      
      if (error) throw error
      return data[0]
    } catch (error) {
      console.error('添加诗歌失败:', error)
      throw error
    }
  }

  // 更新诗歌
  static async updatePoem(id, updates) {
    try {
      const { data, error } = await supabase
        .from('poems')
        .update(updates)
        .eq('id', id)
        .select()
      
      if (error) throw error
      return data[0]
    } catch (error) {
      console.error('更新诗歌失败:', error)
      throw error
    }
  }

  // 删除诗歌
  static async deletePoem(id) {
    try {
      const { error } = await supabase
        .from('poems')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      return true
    } catch (error) {
      console.error('删除诗歌失败:', error)
      throw error
    }
  }
}

export default PoetryService