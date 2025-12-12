/**
 * Yahtsar Social Tracker - Main Application
 * Post & Content Builder Dashboard
 */

const App = {
  currentTab: 'tracker',
  editingPostId: null,

  // ===========================================
  // INITIALIZATION
  // ===========================================

  init() {
    console.log('Yahtsar Social Tracker initializing...');

    // Initialize modules
    Notifications.init();

    // Setup event listeners
    this.setupTabNavigation();
    this.setupPostModal();
    this.setupSettingsModal();
    this.setupIdeaModal();
    this.setupCreatorForm();
    this.setupFilters();
    this.setupExportImport();

    // Render initial content
    this.renderPosts();
    this.renderIdeas();

    // Handle URL params for deep linking
    this.handleDeepLinks();

    // Listen for custom events
    this.setupCustomEvents();

    console.log('Yahtsar Social Tracker ready!');
  },

  // ===========================================
  // TAB NAVIGATION
  // ===========================================

  setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');

    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        this.switchTab(tab);
      });
    });
  },

  switchTab(tabName) {
    // Update buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.toggle('active', content.id === `${tabName}-tab`);
    });

    this.currentTab = tabName;

    // Initialize analytics charts when switching to analytics tab
    if (tabName === 'analytics') {
      Analytics.init();
    }

    // Update URL
    const url = new URL(window.location);
    url.searchParams.set('tab', tabName);
    window.history.replaceState({}, '', url);
  },

  handleDeepLinks() {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    if (tab && ['tracker', 'creator', 'ideas', 'analytics'].includes(tab)) {
      this.switchTab(tab);
    }
  },

  setupCustomEvents() {
    window.addEventListener('switch-tab', (e) => {
      this.switchTab(e.detail);
    });

    window.addEventListener('navigate-to-post', (e) => {
      this.switchTab('tracker');
      // Could scroll to specific post or open edit modal
      this.openEditPost(e.detail);
    });
  },

  // ===========================================
  // POST MANAGEMENT
  // ===========================================

  setupPostModal() {
    const addBtn = document.getElementById('addPostBtn');
    const modal = document.getElementById('postModal');
    const closeBtn = document.getElementById('closePostModal');
    const cancelBtn = document.getElementById('cancelPostBtn');
    const form = document.getElementById('postForm');
    const statusSelect = document.getElementById('postStatus');

    addBtn.addEventListener('click', () => this.openAddPost());
    closeBtn.addEventListener('click', () => this.closePostModal());
    cancelBtn.addEventListener('click', () => this.closePostModal());

    // Show/hide analytics section based on status
    statusSelect.addEventListener('change', () => {
      const analyticsSection = document.getElementById('analyticsSection');
      analyticsSection.style.display = statusSelect.value === 'posted' ? 'block' : 'none';
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.savePost();
    });

    // Close on outside click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) this.closePostModal();
    });
  },

  openAddPost() {
    this.editingPostId = null;
    document.getElementById('postModalTitle').textContent = 'Add New Post';
    document.getElementById('postForm').reset();
    document.getElementById('postDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('analyticsSection').style.display = 'none';
    document.getElementById('postModal').style.display = 'flex';
  },

  openEditPost(postId) {
    const post = Storage.getPostById(postId);
    if (!post) return;

    this.editingPostId = postId;
    document.getElementById('postModalTitle').textContent = 'Edit Post';

    // Fill form
    document.getElementById('postId').value = post.id;
    document.getElementById('postTitle').value = post.title || '';
    document.getElementById('postPlatform').value = post.platform || '';
    document.getElementById('postApp').value = post.app || '';
    document.getElementById('postUrl').value = post.url || '';
    document.getElementById('postDate').value = post.date || '';
    document.getElementById('postStatus').value = post.status || 'draft';
    document.getElementById('postType').value = post.type || 'post';
    document.getElementById('postContent').value = post.content || '';
    document.getElementById('postNotes').value = post.notes || '';

    // Analytics
    const analyticsSection = document.getElementById('analyticsSection');
    analyticsSection.style.display = post.status === 'posted' ? 'block' : 'none';
    document.getElementById('postViews').value = post.views || 0;
    document.getElementById('postLikes').value = post.likes || 0;
    document.getElementById('postComments').value = post.comments || 0;
    document.getElementById('postShares').value = post.shares || 0;

    document.getElementById('postModal').style.display = 'flex';
  },

  closePostModal() {
    document.getElementById('postModal').style.display = 'none';
    this.editingPostId = null;
  },

  savePost() {
    const post = {
      id: this.editingPostId,
      title: document.getElementById('postTitle').value,
      platform: document.getElementById('postPlatform').value,
      app: document.getElementById('postApp').value,
      url: document.getElementById('postUrl').value,
      date: document.getElementById('postDate').value,
      status: document.getElementById('postStatus').value,
      type: document.getElementById('postType').value,
      content: document.getElementById('postContent').value,
      notes: document.getElementById('postNotes').value,
      views: parseInt(document.getElementById('postViews').value) || 0,
      likes: parseInt(document.getElementById('postLikes').value) || 0,
      comments: parseInt(document.getElementById('postComments').value) || 0,
      shares: parseInt(document.getElementById('postShares').value) || 0
    };

    const saved = Storage.savePost(post);
    if (saved) {
      this.showToast('Post saved successfully!', 'success');
      this.closePostModal();
      this.renderPosts();
    } else {
      this.showToast('Error saving post', 'error');
    }
  },

  deletePost(postId) {
    if (!confirm('Are you sure you want to delete this post?')) return;

    if (Storage.deletePost(postId)) {
      this.showToast('Post deleted', 'info');
      this.renderPosts();
    } else {
      this.showToast('Error deleting post', 'error');
    }
  },

  togglePostStatus(postId) {
    const post = Storage.getPostById(postId);
    if (!post) return;

    const statusOrder = ['draft', 'scheduled', 'posted'];
    const currentIndex = statusOrder.indexOf(post.status);
    post.status = statusOrder[(currentIndex + 1) % statusOrder.length];

    Storage.savePost(post);
    this.renderPosts();
    this.showToast(`Status changed to ${post.status}`, 'info');
  },

  // ===========================================
  // POST RENDERING
  // ===========================================

  renderPosts() {
    const container = document.getElementById('postsList');
    let posts = Storage.getPosts();

    // Apply filters
    const platformFilter = document.getElementById('filterPlatform').value;
    const statusFilter = document.getElementById('filterStatus').value;
    const appFilter = document.getElementById('filterApp').value;
    const searchTerm = document.getElementById('searchPosts').value.toLowerCase();

    posts = posts.filter(post => {
      if (platformFilter !== 'all' && post.platform !== platformFilter) return false;
      if (statusFilter !== 'all' && post.status !== statusFilter) return false;
      if (appFilter !== 'all' && post.app !== appFilter) return false;
      if (searchTerm && !post.title.toLowerCase().includes(searchTerm)) return false;
      return true;
    });

    if (posts.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="9" y1="9" x2="15" y2="15"></line>
            <line x1="15" y1="9" x2="9" y2="15"></line>
          </svg>
          <h3>No posts found</h3>
          <p>Try adjusting your filters or add your first post.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = posts.map(post => this.renderPostCard(post)).join('');

    // Add event listeners to action buttons
    container.querySelectorAll('.edit-post').forEach(btn => {
      btn.addEventListener('click', () => this.openEditPost(btn.dataset.id));
    });

    container.querySelectorAll('.delete-post').forEach(btn => {
      btn.addEventListener('click', () => this.deletePost(btn.dataset.id));
    });

    container.querySelectorAll('.toggle-status').forEach(btn => {
      btn.addEventListener('click', () => this.togglePostStatus(btn.dataset.id));
    });
  },

  renderPostCard(post) {
    const platformLabel = this.getPlatformLabel(post.platform);
    const appLabel = this.getAppLabel(post.app);
    const statusLabel = post.status.charAt(0).toUpperCase() + post.status.slice(1);

    return `
      <div class="post-card" data-id="${post.id}">
        <div class="post-card-header">
          <div class="post-card-title">
            ${post.url ? `<a href="${this.escapeHtml(post.url)}" target="_blank" rel="noopener">${this.escapeHtml(post.title)}</a>` : this.escapeHtml(post.title)}
          </div>
          <div class="post-card-meta">
            <span class="post-badge platform-${post.platform}">${platformLabel}</span>
            <span class="post-badge app-${post.app}">${appLabel}</span>
            <span class="post-badge status-${post.status}">${statusLabel}</span>
          </div>
        </div>
        ${post.content ? `<div class="post-card-content">${this.escapeHtml(post.content)}</div>` : ''}
        <div class="post-card-footer">
          <div class="post-stats">
            <span class="post-stat" title="Views">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              ${this.formatNumber(post.views || 0)}
            </span>
            <span class="post-stat" title="Likes">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              ${this.formatNumber(post.likes || 0)}
            </span>
            <span class="post-stat" title="Comments">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              ${this.formatNumber(post.comments || 0)}
            </span>
            <span class="post-stat" title="Date">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              ${post.date || 'No date'}
            </span>
          </div>
          <div class="post-actions">
            <button class="post-action-btn toggle-status" data-id="${post.id}" title="Toggle Status">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </button>
            <button class="post-action-btn edit-post" data-id="${post.id}" title="Edit">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
            </button>
            <button class="post-action-btn delete delete-post" data-id="${post.id}" title="Delete">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;
  },

  setupFilters() {
    const filters = ['filterPlatform', 'filterStatus', 'filterApp', 'searchPosts'];
    filters.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', () => this.renderPosts());
        el.addEventListener('input', () => this.renderPosts());
      }
    });
  },

  // ===========================================
  // CONTENT CREATOR
  // ===========================================

  setupCreatorForm() {
    const generateBtn = document.getElementById('generateContent');
    const generateSingleBtn = document.getElementById('generateSingle');

    generateBtn.addEventListener('click', () => this.generateContent(3));
    generateSingleBtn.addEventListener('click', () => this.generateContent(1));
  },

  generateContent(count) {
    const params = {
      app: document.getElementById('creatorApp').value,
      platform: document.getElementById('creatorPlatform').value,
      type: document.getElementById('creatorType').value,
      tone: document.getElementById('creatorTone').value,
      audience: document.getElementById('creatorAudience').value,
      topic: document.getElementById('creatorTopic').value,
      notes: document.getElementById('creatorNotes').value
    };

    if (!params.topic) {
      this.showToast('Please enter a topic or verse', 'warning');
      return;
    }

    // Show loading state
    const generateBtn = document.getElementById('generateContent');
    const originalText = generateBtn.innerHTML;
    generateBtn.innerHTML = '<span class="spinner" style="width: 16px; height: 16px;"></span> Generating...';
    generateBtn.disabled = true;

    // Generate content
    setTimeout(() => {
      const variations = Generator.generate(params, count);

      // Save to history
      Storage.saveGeneratedContent({
        params,
        variations,
        count
      });

      // Render results
      this.renderGeneratedContent(variations);

      // Restore button
      generateBtn.innerHTML = originalText;
      generateBtn.disabled = false;

      this.showToast(`Generated ${count} variation(s)!`, 'success');
    }, 500);
  },

  renderGeneratedContent(variations) {
    const container = document.getElementById('generatedContent');
    const variationsContainer = document.getElementById('contentVariations');

    container.style.display = 'block';

    variationsContainer.innerHTML = variations.map((v, i) => {
      if (v.type === 'video') {
        return this.renderVideoVariation(v, i);
      } else if (v.type === 'thread') {
        return this.renderThreadVariation(v, i);
      } else if (v.type === 'carousel') {
        return this.renderCarouselVariation(v, i);
      } else {
        return this.renderPostVariation(v, i);
      }
    }).join('');

    // Add event listeners
    variationsContainer.querySelectorAll('.copy-content').forEach(btn => {
      btn.addEventListener('click', () => {
        const index = parseInt(btn.dataset.index);
        const content = variations[index];
        navigator.clipboard.writeText(Generator.formatForCopy(content));
        this.showToast('Copied to clipboard!', 'success');
      });
    });

    variationsContainer.querySelectorAll('.save-as-post').forEach(btn => {
      btn.addEventListener('click', () => {
        const index = parseInt(btn.dataset.index);
        const content = variations[index];
        this.saveGeneratedAsPost(content);
      });
    });

    variationsContainer.querySelectorAll('.open-canva').forEach(btn => {
      btn.addEventListener('click', () => {
        const index = parseInt(btn.dataset.index);
        const content = variations[index];
        window.open(Generator.getCanvaLink(content), '_blank');
      });
    });

    // Scroll to results
    container.scrollIntoView({ behavior: 'smooth' });
  },

  renderPostVariation(v, i) {
    return `
      <div class="variation-card">
        <div class="variation-header">
          <h4>Variation ${v.variationNumber}</h4>
          <div class="variation-actions">
            <button class="secondary-btn copy-content" data-index="${i}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              Copy
            </button>
            <button class="secondary-btn save-as-post" data-index="${i}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                <polyline points="17 21 17 13 7 13 7 21"></polyline>
                <polyline points="7 3 7 8 15 8"></polyline>
              </svg>
              Save as Draft
            </button>
          </div>
        </div>
        <div class="variation-content">
          <div class="variation-text">${this.escapeHtml(v.content)}</div>
          <div class="variation-meta">
            <span>${v.characterCount} / ${v.maxCharacters} chars</span>
            ${v.verse ? `<span>Verse: ${v.verse}</span>` : ''}
            <span>Tone: ${v.tone}</span>
          </div>
        </div>
      </div>
    `;
  },

  renderVideoVariation(v, i) {
    const scriptHtml = Object.entries(v.script).map(([section, text]) => `
      <div class="script-section">
        <div class="script-label">${section}</div>
        <div class="script-text">${this.escapeHtml(text)}</div>
      </div>
    `).join('');

    const storyboardHtml = v.storyboard.map(scene => `
      <div class="script-section">
        <div class="script-label">${scene.timestamp}</div>
        <div class="script-text">
          <strong>Visual:</strong> ${scene.visual}<br>
          <strong>Audio:</strong> ${scene.audio}
        </div>
      </div>
    `).join('');

    return `
      <div class="variation-card">
        <div class="variation-header">
          <h4>Video Script ${v.variationNumber} (${v.duration})</h4>
          <div class="variation-actions">
            <button class="secondary-btn copy-content" data-index="${i}">Copy Script</button>
            <button class="secondary-btn open-canva" data-index="${i}">Open Canva</button>
            <button class="secondary-btn save-as-post" data-index="${i}">Save as Draft</button>
          </div>
        </div>
        <div class="variation-content">
          <h5 style="margin-bottom: 1rem; color: var(--accent-secondary);">Script</h5>
          ${scriptHtml}

          <h5 style="margin: 1.5rem 0 1rem; color: var(--accent-secondary);">Storyboard</h5>
          ${storyboardHtml}

          <div class="thumbnail-preview">
            <h5 style="margin-bottom: 0.5rem;">Thumbnail Concept</h5>
            <div class="thumbnail-canvas">
              <h5>${v.thumbnail.textSuggestion}</h5>
              <p>${v.thumbnail.style}</p>
            </div>
          </div>

          <div class="variation-meta">
            <span>Est. Duration: ~${v.estimatedSeconds}s</span>
            ${v.verse ? `<span>Verse: ${v.verse}</span>` : ''}
          </div>
        </div>
      </div>
    `;
  },

  renderThreadVariation(v, i) {
    const postsHtml = v.posts.map(post => `
      <div class="script-section">
        <div class="script-label">Tweet ${post.number} (${post.type})</div>
        <div class="script-text">${this.escapeHtml(post.content)}</div>
      </div>
    `).join('');

    return `
      <div class="variation-card">
        <div class="variation-header">
          <h4>Thread ${v.variationNumber} (${v.totalPosts} tweets)</h4>
          <div class="variation-actions">
            <button class="secondary-btn copy-content" data-index="${i}">Copy Thread</button>
            <button class="secondary-btn save-as-post" data-index="${i}">Save as Draft</button>
          </div>
        </div>
        <div class="variation-content">
          ${postsHtml}
          <div class="variation-meta">
            ${v.verse ? `<span>Verse: ${v.verse}</span>` : ''}
          </div>
        </div>
      </div>
    `;
  },

  renderCarouselVariation(v, i) {
    const slidesHtml = v.slides.map(slide => `
      <div class="script-section">
        <div class="script-label">Slide ${slide.number} (${slide.type})</div>
        <div class="script-text">
          <strong>${this.escapeHtml(slide.headline)}</strong>
          ${slide.body ? `<br>${this.escapeHtml(slide.body)}` : ''}
          <br><em style="color: var(--text-muted);">${slide.visual}</em>
        </div>
      </div>
    `).join('');

    return `
      <div class="variation-card">
        <div class="variation-header">
          <h4>Carousel ${v.variationNumber} (${v.totalSlides} slides)</h4>
          <div class="variation-actions">
            <button class="secondary-btn copy-content" data-index="${i}">Copy Slides</button>
            <button class="secondary-btn open-canva" data-index="${i}">Open Canva</button>
            <button class="secondary-btn save-as-post" data-index="${i}">Save as Draft</button>
          </div>
        </div>
        <div class="variation-content">
          ${slidesHtml}
          <div class="variation-meta">
            ${v.verse ? `<span>Verse: ${v.verse}</span>` : ''}
          </div>
        </div>
      </div>
    `;
  },

  saveGeneratedAsPost(content) {
    const post = {
      title: content.params.topic,
      platform: content.params.platform,
      app: content.params.app,
      type: content.type,
      status: 'draft',
      date: new Date().toISOString().split('T')[0],
      content: Generator.formatForCopy(content),
      notes: `Generated from ${content.params.tone} template for ${content.params.audience}`
    };

    const saved = Storage.savePost(post);
    if (saved) {
      this.showToast('Saved as draft!', 'success');
      this.renderPosts();
    }
  },

  // ===========================================
  // IDEAS MANAGEMENT
  // ===========================================

  setupIdeaModal() {
    const addBtn = document.getElementById('addIdeaBtn');
    const modal = document.getElementById('ideaModal');
    const closeBtn = document.getElementById('closeIdeaModal');
    const cancelBtn = document.getElementById('cancelIdeaBtn');
    const form = document.getElementById('ideaForm');

    addBtn.addEventListener('click', () => {
      modal.style.display = 'flex';
    });

    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });

    cancelBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveIdea();
    });

    // Category filter buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderIdeas(btn.dataset.category);
      });
    });
  },

  saveIdea() {
    const idea = {
      title: document.getElementById('ideaTitle').value,
      category: document.getElementById('ideaCategory').value,
      description: document.getElementById('ideaDescription').value
    };

    const saved = Storage.saveIdea(idea);
    if (saved) {
      this.showToast('Idea saved!', 'success');
      document.getElementById('ideaModal').style.display = 'none';
      document.getElementById('ideaForm').reset();
      this.renderIdeas();
    }
  },

  renderIdeas(filter = 'all') {
    const container = document.getElementById('ideasGrid');
    let ideas = Storage.getIdeas();

    if (filter !== 'all') {
      ideas = ideas.filter(idea => idea.category === filter);
    }

    container.innerHTML = ideas.map(idea => `
      <div class="idea-card" data-id="${idea.id}">
        <div class="idea-card-header">
          <span class="idea-category-badge ${idea.category}">${this.getCategoryLabel(idea.category)}</span>
          ${idea.isCustom ? '<span style="font-size: 0.6875rem; color: var(--text-muted);">Custom</span>' : ''}
        </div>
        <h4>${this.escapeHtml(idea.title)}</h4>
        <p>${this.escapeHtml(idea.description || '')}</p>
      </div>
    `).join('');

    // Add click handlers to use ideas
    container.querySelectorAll('.idea-card').forEach(card => {
      card.addEventListener('click', () => {
        const ideaId = card.dataset.id;
        this.useIdea(ideaId);
      });
    });
  },

  useIdea(ideaId) {
    const ideas = Storage.getIdeas();
    const idea = ideas.find(i => i.id === ideaId);
    if (!idea) return;

    // Switch to creator tab
    this.switchTab('creator');

    // Fill in the form
    if (idea.app) {
      document.getElementById('creatorApp').value = idea.app;
    }
    if (idea.type === 'video') {
      document.getElementById('creatorType').value = 'video';
    } else if (idea.type === 'thread') {
      document.getElementById('creatorType').value = 'thread';
    }
    if (idea.tone) {
      document.getElementById('creatorTone').value = idea.tone;
    }

    document.getElementById('creatorTopic').value = idea.title;
    document.getElementById('creatorNotes').value = idea.description || '';

    // Set platform if specified
    if (idea.platforms && idea.platforms.length > 0) {
      document.getElementById('creatorPlatform').value = idea.platforms[0];
    }

    this.showToast('Idea loaded! Customize and generate.', 'info');
  },

  getCategoryLabel(category) {
    const labels = {
      'bible-post': 'Bible Post',
      'map-post': 'Map Post',
      'bible-video': 'Bible Video',
      'map-video': 'Map Video',
      'custom': 'Custom'
    };
    return labels[category] || category;
  },

  // ===========================================
  // SETTINGS
  // ===========================================

  setupSettingsModal() {
    const settingsBtn = document.getElementById('settingsBtn');
    const notificationBtn = document.getElementById('notificationBtn');
    const modal = document.getElementById('settingsModal');
    const closeBtn = document.getElementById('closeSettingsModal');
    const saveBtn = document.getElementById('saveSettingsBtn');

    settingsBtn.addEventListener('click', () => this.openSettings());
    notificationBtn.addEventListener('click', () => this.openSettings());
    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
    });
    saveBtn.addEventListener('click', () => this.saveSettings());

    // Enable notifications checkbox
    const enableNotif = document.getElementById('enableNotifications');
    enableNotif.addEventListener('change', async () => {
      if (enableNotif.checked) {
        const result = await Notifications.requestPermission();
        if (!result.success) {
          enableNotif.checked = false;
          this.showToast(result.reason, 'error');
        }
      }
    });
  },

  openSettings() {
    const settings = Storage.getSettings();

    document.getElementById('enableNotifications').checked = settings.notificationsEnabled;
    document.getElementById('dailyReminder').value = settings.dailyReminderTime;
    document.getElementById('weeklyReminder').checked = settings.weeklyReminderEnabled;
    document.getElementById('claudeApiKey').value = settings.claudeApiKey || '';

    document.getElementById('settingsModal').style.display = 'flex';
  },

  saveSettings() {
    const settings = {
      notificationsEnabled: document.getElementById('enableNotifications').checked,
      dailyReminderTime: document.getElementById('dailyReminder').value,
      weeklyReminderEnabled: document.getElementById('weeklyReminder').checked,
      claudeApiKey: document.getElementById('claudeApiKey').value
    };

    Storage.saveSettings(settings);

    // Update notifications
    if (settings.notificationsEnabled) {
      Notifications.setupDailyReminder(settings.dailyReminderTime);
      if (settings.weeklyReminderEnabled) {
        Notifications.setupWeeklyReminder();
      }
    }

    document.getElementById('settingsModal').style.display = 'none';
    this.showToast('Settings saved!', 'success');
  },

  // ===========================================
  // EXPORT/IMPORT
  // ===========================================

  setupExportImport() {
    const exportBtn = document.getElementById('exportData');
    const importBtn = document.getElementById('importData');
    const clearBtn = document.getElementById('clearData');
    const fileInput = document.getElementById('importFileInput');

    exportBtn.addEventListener('click', () => this.exportData());
    importBtn.addEventListener('click', () => fileInput.click());
    clearBtn.addEventListener('click', () => this.clearAllData());

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) this.importData(file);
    });
  },

  exportData() {
    const data = Storage.exportAll();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `yahtsar-social-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    this.showToast('Data exported!', 'success');
  },

  importData(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (Storage.importAll(data)) {
          this.showToast('Data imported successfully!', 'success');
          this.renderPosts();
          this.renderIdeas();
        } else {
          this.showToast('Error importing data', 'error');
        }
      } catch (err) {
        this.showToast('Invalid file format', 'error');
      }
    };
    reader.readAsText(file);
  },

  clearAllData() {
    if (!confirm('Are you sure? This will delete ALL your data and cannot be undone!')) return;
    if (!confirm('Really? All posts, ideas, and settings will be lost forever.')) return;

    Storage.clearAll();
    this.renderPosts();
    this.renderIdeas();
    this.showToast('All data cleared', 'info');
  },

  // ===========================================
  // UTILITIES
  // ===========================================

  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span class="toast-message">${message}</span>
      <button class="toast-close">&times;</button>
    `;

    container.appendChild(toast);

    // Close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
      toast.remove();
    });

    // Auto-remove after 4 seconds
    setTimeout(() => {
      if (toast.parentNode) {
        toast.style.animation = 'toastSlideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
      }
    }, 4000);
  },

  escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  },

  formatNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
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

  getAppLabel(app) {
    const labels = {
      bible: 'Bible',
      map: 'Map',
      general: 'General'
    };
    return labels[app] || app;
  }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
