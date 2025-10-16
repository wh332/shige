<template>
  <div class="home">
    <div class="hero-section">
      <h1 class="hero-title">中华诗词宝库</h1>
      <p class="hero-subtitle">品味千年文化，感受诗词魅力</p>
      <div class="search-container">
        <input 
          v-model="searchQuery"
          type="text" 
          placeholder="搜索诗歌标题、作者或关键词..."
          class="search-input"
        >
        <button class="search-btn">搜索</button>
      </div>
    </div>

    <div class="filters">
      <div class="filter-group">
        <label>朝代：</label>
        <select v-model="selectedDynasty" class="filter-select">
          <option value="">全部</option>
          <option v-for="dynasty in dynasties" :key="dynasty" :value="dynasty">
            {{ dynasty }}
          </option>
        </select>
      </div>
      <div class="filter-group">
        <label>标签：</label>
        <select v-model="selectedTag" class="filter-select">
          <option value="">全部</option>
          <option v-for="tag in allTags" :key="tag" :value="tag">
            {{ tag }}
          </option>
        </select>
      </div>
    </div>

    <div class="poetry-grid">
      <div 
        v-for="poetry in filteredPoetry" 
        :key="poetry.id"
        class="poetry-card"
        @click="viewPoetryDetail(poetry.id)"
      >
        <div class="card-header">
          <h3 class="poetry-title">{{ poetry.title }}</h3>
          <span class="dynasty-badge">{{ poetry.dynasty }}</span>
        </div>
        <p class="poetry-author">{{ poetry.author }}</p>
        <div class="poetry-content">
          {{ poetry.content.split('\n')[0] }}
        </div>
        <div class="tags">
          <span v-for="tag in poetry.tags" :key="tag" class="tag">
            {{ tag }}
          </span>
        </div>
      </div>
    </div>

    <div v-if="filteredPoetry.length === 0" class="no-results">
      <p>没有找到匹配的诗歌</p>
    </div>
  </div>
</template>

<script>
import { poetryList } from '../data/poetryData.js'

export default {
  name: 'Home',
  data() {
    return {
      poetryList: poetryList,
      searchQuery: '',
      selectedDynasty: '',
      selectedTag: ''
    }
  },
  computed: {
    dynasties() {
      return [...new Set(this.poetryList.map(p => p.dynasty))]
    },
    allTags() {
      const tags = this.poetryList.flatMap(p => p.tags)
      return [...new Set(tags)]
    },
    filteredPoetry() {
      return this.poetryList.filter(poetry => {
        const matchesSearch = !this.searchQuery || 
          poetry.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          poetry.author.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          poetry.content.toLowerCase().includes(this.searchQuery.toLowerCase())
        
        const matchesDynasty = !this.selectedDynasty || 
          poetry.dynasty === this.selectedDynasty
        
        const matchesTag = !this.selectedTag || 
          poetry.tags.includes(this.selectedTag)
        
        return matchesSearch && matchesDynasty && matchesTag
      })
    }
  },
  methods: {
    viewPoetryDetail(id) {
      this.$router.push({ name: 'PoetryDetail', params: { id } })
    }
  }
}
</script>

<style scoped>
.home {
  min-height: 100vh;
}

.hero-section {
  text-align: center;
  padding: 4rem 2rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  margin-bottom: 3rem;
  backdrop-filter: blur(10px);
}

.hero-title {
  color: white;
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: 300;
}

.hero-subtitle {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
  margin-bottom: 2rem;
}

.search-container {
  display: flex;
  max-width: 500px;
  margin: 0 auto;
  gap: 1rem;
}

.search-input {
  flex: 1;
  padding: 1rem;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  background: rgba(255, 255, 255, 0.9);
}

.search-btn {
  padding: 1rem 2rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.3s;
}

.search-btn:hover {
  background: #5a6fd8;
}

.filters {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.filter-group label {
  color: white;
  font-weight: 500;
}

.filter-select {
  padding: 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.poetry-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

.poetry-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 1.5rem;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.poetry-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1rem;
}

.poetry-title {
  color: #2c3e50;
  font-size: 1.4rem;
  margin: 0;
}

.dynasty-badge {
  background: #667eea;
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
}

.poetry-author {
  color: #7f8c8d;
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.poetry-content {
  color: #34495e;
  line-height: 1.6;
  margin-bottom: 1rem;
  font-style: italic;
}

.tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  background: #ecf0f1;
  color: #2c3e50;
  padding: 0.2rem 0.8rem;
  border-radius: 12px;
  font-size: 0.8rem;
}

.no-results {
  text-align: center;
  color: white;
  font-size: 1.2rem;
  padding: 3rem;
}

@media (max-width: 768px) {
  .poetry-grid {
    grid-template-columns: 1fr;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .search-container {
    flex-direction: column;
  }
}
</style>