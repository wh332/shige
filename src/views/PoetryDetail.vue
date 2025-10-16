<template>
  <div class="poetry-detail">
    <div class="detail-container">
      <button @click="$router.back()" class="back-btn">← 返回</button>
      
      <div class="poetry-header">
        <h1 class="detail-title">{{ currentPoetry.title }}</h1>
        <div class="poetry-meta">
          <span class="author">{{ currentPoetry.author }}</span>
          <span class="dynasty">{{ currentPoetry.dynasty }}</span>
        </div>
      </div>

      <div class="poetry-content">
        <div class="content-text">
          {{ formattedContent }}
        </div>
      </div>

      <div class="analysis-section">
        <h3>诗歌赏析</h3>
        <p class="analysis-text">{{ currentPoetry.analysis }}</p>
      </div>

      <div class="tags-section">
        <h3>标签</h3>
        <div class="tags">
          <span v-for="tag in currentPoetry.tags" :key="tag" class="tag">
            {{ tag }}
          </span>
        </div>
      </div>

      <div class="navigation">
        <button 
          @click="navigateTo(prevPoetry?.id)" 
          :disabled="!prevPoetry"
          class="nav-btn prev"
        >
          ← 上一首
        </button>
        <button 
          @click="navigateTo(nextPoetry?.id)" 
          :disabled="!nextPoetry"
          class="nav-btn next"
        >
          下一首 →
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { poetryList } from '../data/poetryData.js'

export default {
  name: 'PoetryDetail',
  props: ['id'],
  data() {
    return {
      poetryList: poetryList
    }
  },
  computed: {
    currentPoetry() {
      return this.poetryList.find(p => p.id === parseInt(this.id)) || this.poetryList[0]
    },
    formattedContent() {
      return this.currentPoetry.content.replace(/\n/g, '\n\n')
    },
    currentIndex() {
      return this.poetryList.findIndex(p => p.id === parseInt(this.id))
    },
    prevPoetry() {
      return this.currentIndex > 0 ? this.poetryList[this.currentIndex - 1] : null
    },
    nextPoetry() {
      return this.currentIndex < this.poetryList.length - 1 ? this.poetryList[this.currentIndex + 1] : null
    }
  },
  methods: {
    navigateTo(poetryId) {
      if (poetryId) {
        this.$router.push({ name: 'PoetryDetail', params: { id: poetryId } })
      }
    }
  }
}
</script>

<style scoped>
.poetry-detail {
  min-height: 100vh;
  padding: 2rem 0;
}

.detail-container {
  max-width: 800px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 3rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.back-btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  margin-bottom: 2rem;
  transition: background 0.3s;
}

.back-btn:hover {
  background: #5a6fd8;
}

.poetry-header {
  text-align: center;
  margin-bottom: 3rem;
}

.detail-title {
  color: #2c3e50;
  font-size: 2.5rem;
  margin-bottom: 1rem;
  font-weight: 300;
}

.poetry-meta {
  display: flex;
  justify-content: center;
  gap: 2rem;
  color: #7f8c8d;
  font-size: 1.2rem;
}

.poetry-content {
  margin-bottom: 3rem;
  padding: 2rem;
  background: rgba(102, 126, 234, 0.05);
  border-radius: 15px;
  border-left: 4px solid #667eea;
}

.content-text {
  color: #2c3e50;
  font-size: 1.3rem;
  line-height: 2;
  text-align: center;
  white-space: pre-line;
  font-family: 'SimSun', serif;
}

.analysis-section {
  margin-bottom: 2rem;
}

.analysis-section h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.analysis-text {
  color: #34495e;
  line-height: 1.8;
  font-size: 1.1rem;
  text-indent: 2em;
}

.tags-section {
  margin-bottom: 3rem;
}

.tags-section h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.tags {
  display: flex;
  gap: 0.8rem;
  flex-wrap: wrap;
}

.tag {
  background: #ecf0f1;
  color: #2c3e50;
  padding: 0.5rem 1rem;
  border-radius: 15px;
  font-size: 0.9rem;
}

.navigation {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.nav-btn {
  padding: 1rem 2rem;
  border: 2px solid #667eea;
  background: transparent;
  color: #667eea;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 1rem;
}

.nav-btn:hover:not(:disabled) {
  background: #667eea;
  color: white;
}

.nav-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .detail-container {
    margin: 1rem;
    padding: 2rem;
  }
  
  .detail-title {
    font-size: 2rem;
  }
  
  .content-text {
    font-size: 1.1rem;
  }
  
  .navigation {
    flex-direction: column;
  }
}
</style>