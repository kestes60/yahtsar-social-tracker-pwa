/**
 * Yahtsar Social Tracker - Storage Module
 * localStorage management for posts, ideas, and settings
 */

const Storage = {
  KEYS: {
    POSTS: 'yahtsar_posts',
    IDEAS: 'yahtsar_ideas',
    SETTINGS: 'yahtsar_settings',
    GENERATED: 'yahtsar_generated_history'
  },

  // ===========================================
  // POSTS CRUD OPERATIONS
  // ===========================================

  getPosts() {
    try {
      const posts = localStorage.getItem(this.KEYS.POSTS);
      return posts ? JSON.parse(posts) : [];
    } catch (e) {
      console.error('Error reading posts:', e);
      return [];
    }
  },

  savePost(post) {
    try {
      const posts = this.getPosts();

      if (post.id) {
        // Update existing
        const index = posts.findIndex(p => p.id === post.id);
        if (index !== -1) {
          posts[index] = { ...posts[index], ...post, updatedAt: new Date().toISOString() };
        }
      } else {
        // Create new
        post.id = this.generateId();
        post.createdAt = new Date().toISOString();
        post.updatedAt = post.createdAt;
        posts.unshift(post);
      }

      localStorage.setItem(this.KEYS.POSTS, JSON.stringify(posts));
      return post;
    } catch (e) {
      console.error('Error saving post:', e);
      return null;
    }
  },

  deletePost(postId) {
    try {
      const posts = this.getPosts();
      const filtered = posts.filter(p => p.id !== postId);
      localStorage.setItem(this.KEYS.POSTS, JSON.stringify(filtered));
      return true;
    } catch (e) {
      console.error('Error deleting post:', e);
      return false;
    }
  },

  getPostById(postId) {
    const posts = this.getPosts();
    return posts.find(p => p.id === postId) || null;
  },

  // ===========================================
  // IDEAS OPERATIONS
  // ===========================================

  getIdeas() {
    try {
      const ideas = localStorage.getItem(this.KEYS.IDEAS);
      const userIdeas = ideas ? JSON.parse(ideas) : [];
      // Combine with starter ideas, marking user ideas
      return [...STARTER_IDEAS, ...userIdeas.map(i => ({ ...i, isCustom: true }))];
    } catch (e) {
      console.error('Error reading ideas:', e);
      return STARTER_IDEAS;
    }
  },

  saveIdea(idea) {
    try {
      const ideas = this.getUserIdeas();

      if (!idea.id) {
        idea.id = 'custom-' + this.generateId();
        idea.createdAt = new Date().toISOString();
        idea.isCustom = true;
      }

      ideas.push(idea);
      localStorage.setItem(this.KEYS.IDEAS, JSON.stringify(ideas));
      return idea;
    } catch (e) {
      console.error('Error saving idea:', e);
      return null;
    }
  },

  getUserIdeas() {
    try {
      const ideas = localStorage.getItem(this.KEYS.IDEAS);
      return ideas ? JSON.parse(ideas) : [];
    } catch (e) {
      return [];
    }
  },

  deleteIdea(ideaId) {
    try {
      const ideas = this.getUserIdeas();
      const filtered = ideas.filter(i => i.id !== ideaId);
      localStorage.setItem(this.KEYS.IDEAS, JSON.stringify(filtered));
      return true;
    } catch (e) {
      console.error('Error deleting idea:', e);
      return false;
    }
  },

  // ===========================================
  // SETTINGS OPERATIONS
  // ===========================================

  getSettings() {
    try {
      const settings = localStorage.getItem(this.KEYS.SETTINGS);
      return settings ? JSON.parse(settings) : this.getDefaultSettings();
    } catch (e) {
      return this.getDefaultSettings();
    }
  },

  saveSettings(settings) {
    try {
      const current = this.getSettings();
      const updated = { ...current, ...settings };
      localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(updated));
      return updated;
    } catch (e) {
      console.error('Error saving settings:', e);
      return null;
    }
  },

  getDefaultSettings() {
    return {
      notificationsEnabled: false,
      dailyReminderTime: '09:00',
      weeklyReminderEnabled: false,
      claudeApiKey: '',
      theme: 'dark'
    };
  },

  // ===========================================
  // GENERATED CONTENT HISTORY
  // ===========================================

  saveGeneratedContent(content) {
    try {
      const history = this.getGeneratedHistory();
      content.id = this.generateId();
      content.generatedAt = new Date().toISOString();
      history.unshift(content);

      // Keep only last 50 generated items
      const trimmed = history.slice(0, 50);
      localStorage.setItem(this.KEYS.GENERATED, JSON.stringify(trimmed));
      return content;
    } catch (e) {
      console.error('Error saving generated content:', e);
      return null;
    }
  },

  getGeneratedHistory() {
    try {
      const history = localStorage.getItem(this.KEYS.GENERATED);
      return history ? JSON.parse(history) : [];
    } catch (e) {
      return [];
    }
  },

  // ===========================================
  // ANALYTICS HELPERS
  // ===========================================

  getAnalytics(daysBack = 30) {
    const posts = this.getPosts();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysBack);

    const filteredPosts = daysBack === 'all'
      ? posts
      : posts.filter(p => new Date(p.date || p.createdAt) >= cutoffDate);

    // Calculate totals
    const totals = {
      posts: filteredPosts.length,
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0
    };

    const platformStats = {};
    const dailyStats = {};

    filteredPosts.forEach(post => {
      // Sum analytics
      totals.views += post.views || 0;
      totals.likes += post.likes || 0;
      totals.comments += post.comments || 0;
      totals.shares += post.shares || 0;

      // Platform breakdown
      if (!platformStats[post.platform]) {
        platformStats[post.platform] = { posts: 0, views: 0, likes: 0 };
      }
      platformStats[post.platform].posts++;
      platformStats[post.platform].views += post.views || 0;
      platformStats[post.platform].likes += post.likes || 0;

      // Daily breakdown
      const dateKey = (post.date || post.createdAt).split('T')[0];
      if (!dailyStats[dateKey]) {
        dailyStats[dateKey] = { posts: 0, engagement: 0 };
      }
      dailyStats[dateKey].posts++;
      dailyStats[dateKey].engagement += (post.views || 0) + (post.likes || 0) + (post.comments || 0);
    });

    // Top posts by engagement
    const topPosts = [...filteredPosts]
      .map(p => ({
        ...p,
        engagement: (p.views || 0) + (p.likes || 0) * 2 + (p.comments || 0) * 3
      }))
      .sort((a, b) => b.engagement - a.engagement)
      .slice(0, 5);

    return {
      totals,
      platformStats,
      dailyStats,
      topPosts
    };
  },

  // ===========================================
  // EXPORT/IMPORT
  // ===========================================

  exportAll() {
    return {
      posts: this.getPosts(),
      ideas: this.getUserIdeas(),
      settings: this.getSettings(),
      generated: this.getGeneratedHistory(),
      exportedAt: new Date().toISOString(),
      version: '1.0'
    };
  },

  importAll(data) {
    try {
      if (data.posts) {
        localStorage.setItem(this.KEYS.POSTS, JSON.stringify(data.posts));
      }
      if (data.ideas) {
        localStorage.setItem(this.KEYS.IDEAS, JSON.stringify(data.ideas));
      }
      if (data.settings) {
        localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(data.settings));
      }
      if (data.generated) {
        localStorage.setItem(this.KEYS.GENERATED, JSON.stringify(data.generated));
      }
      return true;
    } catch (e) {
      console.error('Error importing data:', e);
      return false;
    }
  },

  clearAll() {
    localStorage.removeItem(this.KEYS.POSTS);
    localStorage.removeItem(this.KEYS.IDEAS);
    localStorage.removeItem(this.KEYS.SETTINGS);
    localStorage.removeItem(this.KEYS.GENERATED);
  },

  // ===========================================
  // UTILITY
  // ===========================================

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
  }
};
