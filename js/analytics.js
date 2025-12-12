/**
 * Yahtsar Social Tracker - Analytics Module
 * Chart rendering and analytics visualization
 */

const Analytics = {
  platformChart: null,
  engagementChart: null,
  colors: {
    x: '#1da1f2',
    linkedin: '#0077b5',
    reddit: '#ff4500',
    tiktok: '#ff0050',
    youtube: '#ff0000'
  },

  // ===========================================
  // INITIALIZATION
  // ===========================================

  init() {
    this.renderStats();
    this.renderPlatformChart();
    this.renderEngagementChart();
    this.renderTopPosts();

    // Listen for range changes
    const rangeSelect = document.getElementById('analyticsRange');
    if (rangeSelect) {
      rangeSelect.addEventListener('change', () => {
        this.refresh();
      });
    }
  },

  refresh() {
    this.renderStats();
    this.renderPlatformChart();
    this.renderEngagementChart();
    this.renderTopPosts();
  },

  getSelectedRange() {
    const rangeSelect = document.getElementById('analyticsRange');
    const value = rangeSelect ? rangeSelect.value : '30';
    return value === 'all' ? 'all' : parseInt(value);
  },

  // ===========================================
  // STATS OVERVIEW
  // ===========================================

  renderStats() {
    const range = this.getSelectedRange();
    const analytics = Storage.getAnalytics(range);

    document.getElementById('totalPosts').textContent = this.formatNumber(analytics.totals.posts);
    document.getElementById('totalViews').textContent = this.formatNumber(analytics.totals.views);
    document.getElementById('totalLikes').textContent = this.formatNumber(analytics.totals.likes);
    document.getElementById('totalComments').textContent = this.formatNumber(analytics.totals.comments);
  },

  // ===========================================
  // PLATFORM CHART
  // ===========================================

  renderPlatformChart() {
    const canvas = document.getElementById('platformCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const range = this.getSelectedRange();
    const analytics = Storage.getAnalytics(range);

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const platforms = Object.keys(analytics.platformStats);
    if (platforms.length === 0) {
      this.renderEmptyChart(ctx, canvas, 'No platform data yet');
      return;
    }

    // Set canvas size
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = 250;

    const padding = 50;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const barWidth = Math.min(60, chartWidth / platforms.length - 20);

    // Find max value
    const maxPosts = Math.max(...platforms.map(p => analytics.platformStats[p].posts));
    const scale = maxPosts > 0 ? chartHeight / maxPosts : 1;

    // Draw bars
    platforms.forEach((platform, index) => {
      const stats = analytics.platformStats[platform];
      const x = padding + index * (chartWidth / platforms.length) + (chartWidth / platforms.length - barWidth) / 2;
      const barHeight = stats.posts * scale;
      const y = canvas.height - padding - barHeight;

      // Bar
      ctx.fillStyle = this.colors[platform] || '#7c3aed';
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, 4);
      ctx.fill();

      // Value label
      ctx.fillStyle = '#f0f6fc';
      ctx.font = '12px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(stats.posts, x + barWidth / 2, y - 8);

      // Platform label
      ctx.fillStyle = '#8b949e';
      ctx.font = '11px Inter';
      ctx.fillText(this.getPlatformLabel(platform), x + barWidth / 2, canvas.height - padding + 20);
    });

    // Draw Y axis
    ctx.strokeStyle = '#30363d';
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.stroke();

    // Draw X axis
    ctx.beginPath();
    ctx.moveTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();
  },

  // ===========================================
  // ENGAGEMENT CHART
  // ===========================================

  renderEngagementChart() {
    const canvas = document.getElementById('engagementCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const range = this.getSelectedRange();
    const analytics = Storage.getAnalytics(range);

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const dates = Object.keys(analytics.dailyStats).sort();
    if (dates.length === 0) {
      this.renderEmptyChart(ctx, canvas, 'No engagement data yet');
      return;
    }

    // Set canvas size
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = 250;

    const padding = 50;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;

    // Get data points
    const engagementData = dates.map(date => analytics.dailyStats[date].engagement);
    const maxEngagement = Math.max(...engagementData, 1);
    const scale = chartHeight / maxEngagement;

    // Draw gradient fill
    const gradient = ctx.createLinearGradient(0, padding, 0, canvas.height - padding);
    gradient.addColorStop(0, 'rgba(124, 58, 237, 0.3)');
    gradient.addColorStop(1, 'rgba(124, 58, 237, 0)');

    ctx.beginPath();
    ctx.moveTo(padding, canvas.height - padding);

    dates.forEach((date, index) => {
      const x = padding + (index / (dates.length - 1 || 1)) * chartWidth;
      const y = canvas.height - padding - engagementData[index] * scale;
      ctx.lineTo(x, y);
    });

    ctx.lineTo(padding + chartWidth, canvas.height - padding);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw line
    ctx.beginPath();
    ctx.strokeStyle = '#7c3aed';
    ctx.lineWidth = 2;

    dates.forEach((date, index) => {
      const x = padding + (index / (dates.length - 1 || 1)) * chartWidth;
      const y = canvas.height - padding - engagementData[index] * scale;

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.stroke();

    // Draw points
    dates.forEach((date, index) => {
      const x = padding + (index / (dates.length - 1 || 1)) * chartWidth;
      const y = canvas.height - padding - engagementData[index] * scale;

      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#7c3aed';
      ctx.fill();
      ctx.strokeStyle = '#0d1117';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Draw axes
    ctx.strokeStyle = '#30363d';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();

    // Date labels (show first, middle, last)
    ctx.fillStyle = '#8b949e';
    ctx.font = '10px Inter';
    ctx.textAlign = 'center';

    if (dates.length > 0) {
      const formatDate = (d) => {
        const date = new Date(d);
        return `${date.getMonth() + 1}/${date.getDate()}`;
      };

      ctx.fillText(formatDate(dates[0]), padding, canvas.height - padding + 20);
      if (dates.length > 2) {
        const midIndex = Math.floor(dates.length / 2);
        ctx.fillText(formatDate(dates[midIndex]), padding + chartWidth / 2, canvas.height - padding + 20);
      }
      ctx.fillText(formatDate(dates[dates.length - 1]), canvas.width - padding, canvas.height - padding + 20);
    }
  },

  renderEmptyChart(ctx, canvas, message) {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = 250;

    ctx.fillStyle = '#8b949e';
    ctx.font = '14px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(message, canvas.width / 2, canvas.height / 2);
  },

  // ===========================================
  // TOP POSTS
  // ===========================================

  renderTopPosts() {
    const container = document.getElementById('topPosts');
    if (!container) return;

    const range = this.getSelectedRange();
    const analytics = Storage.getAnalytics(range);

    if (analytics.topPosts.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="padding: 2rem;">
          <p>No posts with engagement data yet.</p>
          <p style="font-size: 0.875rem; color: var(--text-muted);">
            Add views and likes to your posted content to see rankings.
          </p>
        </div>
      `;
      return;
    }

    container.innerHTML = analytics.topPosts.map((post, index) => `
      <div class="top-post-item">
        <div class="top-post-info">
          <span class="top-post-rank">#${index + 1}</span>
          <div>
            <div class="top-post-title">${this.escapeHtml(post.title)}</div>
            <span class="post-badge platform-${post.platform}">${this.getPlatformLabel(post.platform)}</span>
          </div>
        </div>
        <div class="top-post-stats">
          <span title="Views">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle;">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            ${this.formatNumber(post.views || 0)}
          </span>
          <span title="Likes">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle;">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            ${this.formatNumber(post.likes || 0)}
          </span>
        </div>
      </div>
    `).join('');
  },

  // ===========================================
  // UTILITIES
  // ===========================================

  formatNumber(num) {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  },

  getPlatformLabel(platform) {
    const labels = {
      x: 'X',
      linkedin: 'LinkedIn',
      reddit: 'Reddit',
      tiktok: 'TikTok',
      youtube: 'YouTube'
    };
    return labels[platform] || platform;
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
};
