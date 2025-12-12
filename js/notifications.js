/**
 * Yahtsar Social Tracker - Notifications Module
 * Browser notifications and reminder system
 */

const Notifications = {
  permission: 'default',
  dailyCheckInterval: null,
  reminderTimeout: null,

  // ===========================================
  // INITIALIZATION
  // ===========================================

  async init() {
    // Check if notifications are supported
    if (!('Notification' in window)) {
      console.warn('Notifications not supported');
      return false;
    }

    this.permission = Notification.permission;

    // Load settings and set up reminders
    const settings = Storage.getSettings();
    if (settings.notificationsEnabled && this.permission === 'granted') {
      this.setupDailyReminder(settings.dailyReminderTime);
      if (settings.weeklyReminderEnabled) {
        this.setupWeeklyReminder();
      }
    }

    // Start checking for scheduled posts
    this.startScheduledPostChecker();

    return true;
  },

  // ===========================================
  // PERMISSION HANDLING
  // ===========================================

  async requestPermission() {
    if (!('Notification' in window)) {
      return { success: false, reason: 'Notifications not supported' };
    }

    if (this.permission === 'granted') {
      return { success: true };
    }

    if (this.permission === 'denied') {
      return { success: false, reason: 'Notifications blocked. Please enable in browser settings.' };
    }

    try {
      const result = await Notification.requestPermission();
      this.permission = result;

      if (result === 'granted') {
        // Show welcome notification
        this.send('Yahtsar Social Tracker', {
          body: 'Notifications enabled! You\'ll receive reminders for your content schedule.',
          icon: 'icons/icon-192.png'
        });
        return { success: true };
      }

      return { success: false, reason: 'Permission denied' };
    } catch (e) {
      console.error('Error requesting notification permission:', e);
      return { success: false, reason: e.message };
    }
  },

  // ===========================================
  // SEND NOTIFICATIONS
  // ===========================================

  send(title, options = {}) {
    if (this.permission !== 'granted') {
      console.warn('Notification permission not granted');
      return null;
    }

    const defaultOptions = {
      icon: 'icons/icon-192.png',
      badge: 'icons/icon-96.png',
      vibrate: [100, 50, 100],
      tag: 'yahtsar-social',
      requireInteraction: false,
      silent: false
    };

    const notification = new Notification(title, { ...defaultOptions, ...options });

    notification.onclick = (event) => {
      event.preventDefault();
      window.focus();
      notification.close();

      // Handle action based on data
      if (options.data && options.data.action) {
        this.handleNotificationAction(options.data.action, options.data);
      }
    };

    return notification;
  },

  handleNotificationAction(action, data) {
    switch (action) {
      case 'view-post':
        if (data.postId) {
          window.dispatchEvent(new CustomEvent('navigate-to-post', { detail: data.postId }));
        }
        break;
      case 'create-content':
        window.dispatchEvent(new CustomEvent('switch-tab', { detail: 'creator' }));
        break;
      case 'review-analytics':
        window.dispatchEvent(new CustomEvent('switch-tab', { detail: 'analytics' }));
        break;
      default:
        break;
    }
  },

  // ===========================================
  // DAILY REMINDERS
  // ===========================================

  setupDailyReminder(time = '09:00') {
    // Clear existing timeout
    if (this.reminderTimeout) {
      clearTimeout(this.reminderTimeout);
    }

    const [hours, minutes] = time.split(':').map(Number);
    const now = new Date();
    const reminderTime = new Date();
    reminderTime.setHours(hours, minutes, 0, 0);

    // If time has passed today, schedule for tomorrow
    if (reminderTime <= now) {
      reminderTime.setDate(reminderTime.getDate() + 1);
    }

    const msUntilReminder = reminderTime.getTime() - now.getTime();

    this.reminderTimeout = setTimeout(() => {
      this.sendDailyReminder();
      // Reschedule for tomorrow
      this.setupDailyReminder(time);
    }, msUntilReminder);

    console.log(`Daily reminder scheduled for ${reminderTime.toLocaleString()}`);
  },

  sendDailyReminder() {
    const posts = Storage.getPosts();
    const today = new Date().toISOString().split('T')[0];

    // Check for scheduled posts due today
    const scheduledToday = posts.filter(p =>
      p.status === 'scheduled' &&
      p.date === today
    );

    // Check for drafts that need attention
    const drafts = posts.filter(p => p.status === 'draft');

    // Generate reminder suggestions
    const ideas = Storage.getIdeas();
    const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];

    let body = '';
    let data = { action: 'create-content' };

    if (scheduledToday.length > 0) {
      body = `You have ${scheduledToday.length} post(s) scheduled for today!`;
      data = { action: 'view-post', postId: scheduledToday[0].id };
    } else if (drafts.length > 0) {
      body = `You have ${drafts.length} draft(s) waiting. Time to post?`;
      data = { action: 'view-post', postId: drafts[0].id };
    } else if (randomIdea) {
      body = `Content idea: "${randomIdea.title}" - Ready to create?`;
    } else {
      body = 'Time to create some faith-filled content!';
    }

    this.send('Daily Content Reminder', { body, data });
  },

  // ===========================================
  // WEEKLY REMINDERS
  // ===========================================

  setupWeeklyReminder() {
    // Check every day if it's Sunday (day 0)
    const checkWeekly = () => {
      const today = new Date();
      if (today.getDay() === 0 && today.getHours() === 18) { // Sunday 6 PM
        this.sendWeeklyReminder();
      }
    };

    // Check every hour
    setInterval(checkWeekly, 60 * 60 * 1000);
  },

  sendWeeklyReminder() {
    const analytics = Storage.getAnalytics(7);

    let body = `This week: ${analytics.totals.posts} posts, ${analytics.totals.views} views, ${analytics.totals.likes} likes.`;

    if (analytics.totals.posts === 0) {
      body = 'No posts this week! Plan your content for next week.';
    }

    this.send('Weekly Content Review', {
      body,
      data: { action: 'review-analytics' }
    });
  },

  // ===========================================
  // SCHEDULED POST CHECKER
  // ===========================================

  startScheduledPostChecker() {
    // Check every 15 minutes for posts that are due
    this.dailyCheckInterval = setInterval(() => {
      this.checkScheduledPosts();
    }, 15 * 60 * 1000);

    // Also check immediately
    this.checkScheduledPosts();
  },

  checkScheduledPosts() {
    if (this.permission !== 'granted') return;

    const posts = Storage.getPosts();
    const now = new Date();

    posts.forEach(post => {
      if (post.status === 'scheduled' && post.date) {
        const postDate = new Date(post.date);
        const timeDiff = postDate.getTime() - now.getTime();
        const hoursDiff = timeDiff / (1000 * 60 * 60);

        // Notify if post is due within the next hour
        if (hoursDiff > 0 && hoursDiff <= 1 && !post.notified) {
          this.send('Post Due Soon!', {
            body: `"${post.title}" is scheduled for posting.`,
            data: { action: 'view-post', postId: post.id }
          });

          // Mark as notified
          post.notified = true;
          Storage.savePost(post);
        }
      }
    });
  },

  // ===========================================
  // CONTENT SUGGESTIONS
  // ===========================================

  getContentSuggestions() {
    const posts = Storage.getPosts();
    const now = new Date();
    const suggestions = [];

    // Check posting frequency
    const lastWeekPosts = posts.filter(p => {
      const postDate = new Date(p.date || p.createdAt);
      const daysDiff = (now - postDate) / (1000 * 60 * 60 * 24);
      return daysDiff <= 7;
    });

    if (lastWeekPosts.length < 3) {
      suggestions.push({
        type: 'frequency',
        message: `Only ${lastWeekPosts.length} posts this week. Consider posting more frequently for better engagement.`
      });
    }

    // Check platform diversity
    const platforms = [...new Set(posts.slice(0, 10).map(p => p.platform))];
    if (platforms.length < 3) {
      suggestions.push({
        type: 'diversity',
        message: 'Try diversifying your platforms! Different audiences need different approaches.'
      });
    }

    // Check for video content
    const recentVideos = posts.slice(0, 20).filter(p => p.type === 'video');
    if (recentVideos.length < 3) {
      suggestions.push({
        type: 'video',
        message: 'Video content drives higher engagement. Try creating more short-form videos!'
      });
    }

    return suggestions;
  },

  // ===========================================
  // CLEANUP
  // ===========================================

  destroy() {
    if (this.reminderTimeout) {
      clearTimeout(this.reminderTimeout);
    }
    if (this.dailyCheckInterval) {
      clearInterval(this.dailyCheckInterval);
    }
  }
};
