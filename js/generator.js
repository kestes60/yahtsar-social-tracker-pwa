/**
 * Yahtsar Social Tracker - Content Generator Module
 * Template-based content generation for posts and video scripts
 */

const Generator = {
  // ===========================================
  // MAIN GENERATION METHODS
  // ===========================================

  /**
   * Generate content based on parameters
   * @param {Object} params - Generation parameters
   * @param {number} count - Number of variations to generate (1-3)
   * @returns {Array} Generated content variations
   */
  generate(params, count = 3) {
    const { app, platform, type, tone, audience, topic, notes } = params;

    const variations = [];
    for (let i = 0; i < count; i++) {
      let content;

      if (type === 'video') {
        content = this.generateVideoScript(params, i);
      } else if (type === 'thread') {
        content = this.generateThread(params, i);
      } else if (type === 'carousel') {
        content = this.generateCarousel(params, i);
      } else {
        content = this.generatePost(params, i);
      }

      variations.push({
        ...content,
        variationNumber: i + 1,
        params,
        generatedAt: new Date().toISOString()
      });
    }

    return variations;
  },

  // ===========================================
  // POST GENERATION
  // ===========================================

  generatePost(params, variationIndex = 0) {
    const { platform, tone, topic, audience, app, notes } = params;
    const platformConfig = POST_TEMPLATES[platform] || POST_TEMPLATES.x;

    // Find relevant verse
    const verse = this.findRelevantVerse(topic);

    // Build content components
    const hook = this.generateHook(tone, topic, audience, variationIndex);
    const body = this.generateBody(tone, topic, verse, app, variationIndex);
    const cta = this.generateCTA(app, platform);
    const hashtags = this.getHashtags(platform, topic, app);

    // Assemble post
    let content = `${hook}\n\n${body}`;

    if (verse) {
      content += `\n\n"${verse.text.substring(0, 100)}${verse.text.length > 100 ? '...' : ''}" - ${verse.ref}`;
    }

    content += `\n\n${cta}`;

    // Add hashtags based on platform limit
    if (platformConfig.hashtagLimit > 0) {
      content += `\n\n${hashtags.slice(0, platformConfig.hashtagLimit).join(' ')}`;
    }

    // Truncate if necessary
    if (content.length > platformConfig.maxLength) {
      content = this.truncateContent(content, platformConfig.maxLength);
    }

    return {
      type: 'post',
      content,
      characterCount: content.length,
      maxCharacters: platformConfig.maxLength,
      verse: verse ? verse.ref : null,
      hashtags,
      platform,
      tone
    };
  },

  // ===========================================
  // VIDEO SCRIPT GENERATION
  // ===========================================

  generateVideoScript(params, variationIndex = 0) {
    const { tone, topic, audience, app, notes, platform } = params;

    // Determine duration based on platform
    let duration = '30-60s';
    if (platform === 'tiktok') {
      duration = variationIndex === 0 ? '15-30s' : '30-60s';
    } else if (platform === 'youtube') {
      duration = variationIndex === 0 ? '60-90s' : '30-60s';
    }

    const durationKey = duration.replace('s', '');
    const templates = VIDEO_TEMPLATES[duration] || VIDEO_TEMPLATES['30-60s'];
    const toneTemplates = templates.templates[tone] || templates.templates.edgy;

    // Find relevant verse
    const verse = this.findRelevantVerse(topic);

    // Build script sections
    const script = {};
    templates.structure.forEach(section => {
      if (toneTemplates[section]) {
        const options = toneTemplates[section];
        let text = options[variationIndex % options.length] || options[0];

        // Replace placeholders
        text = this.replacePlaceholders(text, { topic, verse, audience, app, notes });
        script[section] = text;
      }
    });

    // Generate storyboard notes
    const storyboard = this.generateStoryboard(script, duration, tone);

    // Generate thumbnail concept
    const thumbnail = this.generateThumbnailConcept(topic, tone, verse);

    // Calculate estimated duration
    const wordCount = Object.values(script).join(' ').split(' ').length;
    const estimatedSeconds = Math.round(wordCount / 2.5); // ~150 words per minute

    return {
      type: 'video',
      script,
      storyboard,
      thumbnail,
      duration,
      estimatedSeconds,
      verse: verse ? verse.ref : null,
      platform,
      tone
    };
  },

  generateStoryboard(script, duration, tone) {
    const scenes = [];

    if (script.hook) {
      scenes.push({
        timestamp: '0:00',
        visual: tone === 'edgy' ? 'Bold text animation, dark background, glitch effect' : 'Soft fade in, gentle light',
        audio: 'Dramatic music hit / Hook voiceover',
        text: script.hook
      });
    }

    if (script.tension || script.context) {
      scenes.push({
        timestamp: duration === '15-30s' ? '0:05' : '0:08',
        visual: 'B-roll or animated graphics, text overlay',
        audio: 'Building tension / Explanation voiceover',
        text: script.tension || script.context
      });
    }

    if (script.resolution || script.verse_tie_in) {
      scenes.push({
        timestamp: duration === '15-30s' ? '0:12' : '0:20',
        visual: 'Bible verse on screen, cross imagery, light breaking through',
        audio: 'Musical resolve / Key message voiceover',
        text: script.resolution || script.verse_tie_in
      });
    }

    if (script.cta || script.call_to_action) {
      scenes.push({
        timestamp: duration === '15-30s' ? '0:22' : '0:35',
        visual: 'Logo, app icon, follow button animation',
        audio: 'Upbeat outro / CTA voiceover',
        text: script.cta || script.call_to_action
      });
    }

    return scenes;
  },

  generateThumbnailConcept(topic, tone, verse) {
    const concepts = {
      edgy: {
        style: 'High contrast, bold typography, dramatic lighting',
        elements: ['Large text with question/statement', 'Silhouette or dramatic pose', 'Color splash (purple/red)'],
        textSuggestion: this.generateThumbnailText(topic, tone)
      },
      inspirational: {
        style: 'Warm tones, soft light, hopeful imagery',
        elements: ['Uplifting imagery', 'Verse reference', 'Gentle gradient'],
        textSuggestion: this.generateThumbnailText(topic, tone)
      },
      educational: {
        style: 'Clean, professional, informative',
        elements: ['Map or artifact image', 'Topic title', 'Educational icons'],
        textSuggestion: this.generateThumbnailText(topic, tone)
      }
    };

    return concepts[tone] || concepts.edgy;
  },

  generateThumbnailText(topic, tone) {
    const edgyTexts = [
      `"${topic.toUpperCase()}?"`,
      `The truth about ${topic}`,
      `They won't tell you this...`,
      `${topic} - Raw truth`
    ];

    const inspirationalTexts = [
      `Finding hope in ${topic}`,
      `${topic} - A new perspective`,
      `When ${topic} meets grace`,
      `The beauty of ${topic}`
    ];

    const texts = tone === 'edgy' ? edgyTexts : inspirationalTexts;
    return texts[Math.floor(Math.random() * texts.length)];
  },

  // ===========================================
  // THREAD GENERATION
  // ===========================================

  generateThread(params, variationIndex = 0) {
    const { topic, tone, app, platform } = params;
    const verse = this.findRelevantVerse(topic);
    const threadPosts = [];

    // Hook tweet
    threadPosts.push({
      number: 1,
      content: this.generateHook(tone, topic, params.audience, variationIndex) + '\n\n[Thread]',
      type: 'hook'
    });

    // Context/Background
    threadPosts.push({
      number: 2,
      content: `Let me break this down...\n\n${this.generateContext(topic, app)}`,
      type: 'context'
    });

    // Main points (2-3 tweets)
    const points = this.generateMainPoints(topic, verse, tone);
    points.forEach((point, i) => {
      threadPosts.push({
        number: i + 3,
        content: point,
        type: 'point'
      });
    });

    // Conclusion
    threadPosts.push({
      number: threadPosts.length + 1,
      content: this.generateConclusion(tone, verse) + '\n\n' + this.generateCTA(app, platform),
      type: 'conclusion'
    });

    return {
      type: 'thread',
      posts: threadPosts,
      totalPosts: threadPosts.length,
      verse: verse ? verse.ref : null,
      platform,
      tone
    };
  },

  // ===========================================
  // CAROUSEL GENERATION
  // ===========================================

  generateCarousel(params, variationIndex = 0) {
    const { topic, tone, app } = params;
    const verse = this.findRelevantVerse(topic);
    const slides = [];

    // Cover slide
    slides.push({
      number: 1,
      type: 'cover',
      headline: this.generateHook(tone, topic, params.audience, variationIndex),
      subheadline: 'Swipe to learn more',
      visual: 'Bold typography, brand colors'
    });

    // Content slides
    const points = this.generateMainPoints(topic, verse, tone);
    points.forEach((point, i) => {
      slides.push({
        number: i + 2,
        type: 'content',
        headline: `Point ${i + 1}`,
        body: point,
        visual: 'Supporting graphic or icon'
      });
    });

    // Verse slide
    if (verse) {
      slides.push({
        number: slides.length + 1,
        type: 'verse',
        headline: verse.ref,
        body: verse.text,
        visual: 'Scripture typography treatment'
      });
    }

    // CTA slide
    slides.push({
      number: slides.length + 1,
      type: 'cta',
      headline: 'Want to go deeper?',
      body: this.generateCTA(app, params.platform),
      visual: 'App icon, follow button'
    });

    return {
      type: 'carousel',
      slides,
      totalSlides: slides.length,
      verse: verse ? verse.ref : null,
      platform: params.platform,
      tone
    };
  },

  // ===========================================
  // HELPER METHODS
  // ===========================================

  generateHook(tone, topic, audience, variation = 0) {
    const hooks = {
      edgy: {
        'young-secular': [
          `"${topic}?" They told you it's BS. What if they're wrong?`,
          `Hot take: Everything you learned about ${topic} is backwards.`,
          `POV: You finally read ${topic} for yourself...`,
          `Church hurt you. But have you actually read what Jesus said?`
        ],
        'young-christian': [
          `Why doesn't ${topic} feel real anymore?`,
          `Okay but why did no one explain ${topic} like this before?`,
          `The ${topic} sermon they won't preach...`,
          `When ${topic} finally clicks... everything changes.`
        ],
        default: [
          `Let's talk about ${topic}. No judgment.`,
          `What they don't tell you about ${topic}...`,
          `${topic} hits different when you understand this.`
        ]
      },
      professional: {
        default: [
          `I've been thinking about ${topic} lately...`,
          `An insight on ${topic} that changed my perspective:`,
          `What ancient wisdom teaches us about ${topic}:`
        ]
      },
      inspirational: {
        default: [
          `When ${topic} feels impossible to understand...`,
          `Reminder: ${topic} is not what you think.`,
          `Finding hope in ${topic}...`
        ]
      },
      educational: {
        default: [
          `The history of ${topic} is fascinating:`,
          `New discovery about ${topic}:`,
          `What we now know about ${topic}:`
        ]
      },
      conversational: {
        default: [
          `Can we talk about ${topic} for a sec?`,
          `So I was reading about ${topic}...`,
          `${topic} - here's my take:`
        ]
      }
    };

    const toneHooks = hooks[tone] || hooks.edgy;
    const audienceHooks = toneHooks[audience] || toneHooks.default;
    return audienceHooks[variation % audienceHooks.length];
  },

  generateBody(tone, topic, verse, app, variation = 0) {
    let body = '';

    if (app === 'bible') {
      const bibleContexts = [
        `This verse in context changes everything about ${topic}.`,
        `Read it yourself - the original text says something different than you were told.`,
        `Ancient wisdom, modern application.`,
        `The full passage tells a different story.`
      ];
      body = bibleContexts[variation % bibleContexts.length];
    } else if (app === 'map') {
      const mapContexts = [
        `The archaeological evidence for ${topic} is mounting.`,
        `Walking where these events happened changes your perspective.`,
        `The geography explains so much about ${topic}.`,
        `Excavations reveal what the text describes.`
      ];
      body = mapContexts[variation % mapContexts.length];
    } else {
      body = `Understanding ${topic} requires looking beyond the surface.`;
    }

    return body;
  },

  generateContext(topic, app) {
    if (app === 'bible') {
      return `When we look at ${topic} in its original context, the meaning deepens. Here's what most people miss...`;
    } else if (app === 'map') {
      return `The location matters. ${topic} happened in a specific place, with specific geography that shapes the whole story.`;
    }
    return `${topic} has a richer history than most realize. Let me explain...`;
  },

  generateMainPoints(topic, verse, tone) {
    const points = [];

    points.push(`First, the context: ${topic} wasn't written in a vacuum. Understanding the historical setting unlocks the meaning.`);

    if (verse) {
      points.push(`The key verse: "${verse.text.substring(0, 150)}${verse.text.length > 150 ? '...' : ''}" (${verse.ref})\n\nThis changes everything when you understand WHO it was written to.`);
    }

    points.push(`The application: ${topic} isn't just ancient history. It speaks directly to what you're facing right now.`);

    return points;
  },

  generateConclusion(tone, verse) {
    if (tone === 'edgy') {
      return `Bottom line? The religious version you were sold might be wrong. Read it yourself. Make your own call.`;
    } else if (tone === 'inspirational') {
      return `There's hope here. Real hope. Not religious cliches - something that actually holds.`;
    } else {
      return `The evidence speaks for itself. Dig deeper and see what you find.`;
    }
  },

  generateCTA(app, platform) {
    const ctas = {
      bible: {
        x: 'Explore the full context in the Yahtsar Bible App',
        linkedin: 'Dive deeper into the original text at yahtsar.com',
        tiktok: 'Link in bio for the full passage',
        youtube: 'Check the Yahtsar Bible App to read it yourself',
        reddit: 'Full context available in the Yahtsar Bible App'
      },
      map: {
        x: 'See the 3D map in the Yahtsar Map App',
        linkedin: 'Explore the archaeological sites at yahtsar.com',
        tiktok: 'Link in bio to explore the map',
        youtube: 'Interactive map in the Yahtsar Map App',
        reddit: 'Explore the location in the Yahtsar Map App'
      },
      general: {
        x: 'More at yahtsar.com',
        linkedin: 'Learn more at yahtsar.com',
        tiktok: 'Link in bio',
        youtube: 'Subscribe for more',
        reddit: 'Check out yahtsar.com for more resources'
      }
    };

    return (ctas[app] || ctas.general)[platform] || ctas.general.x;
  },

  findRelevantVerse(topic) {
    const topicLower = topic.toLowerCase();

    // Check for specific verse references
    const verseRefMatch = topic.match(/(\d?\s*[A-Za-z]+)\s+(\d+):(\d+)/);
    if (verseRefMatch) {
      // Try to find in our database
      for (const category of Object.values(VERSE_DATABASE)) {
        const found = category.find(v =>
          v.ref.toLowerCase().includes(verseRefMatch[0].toLowerCase())
        );
        if (found) return found;
      }
    }

    // Match by theme keywords
    const themeMatches = {
      grace: ['grace', 'forgive', 'love', 'salvation', 'john 3', 'saved'],
      anxiety: ['anxiety', 'worry', 'fear', 'peace', 'stress', 'mental', 'psalm 23'],
      purpose: ['purpose', 'plan', 'future', 'direction', 'jeremiah', 'romans 8'],
      redemption: ['redemption', 'sin', 'forgiven', 'new', 'second chance', 'fresh start'],
      strength: ['strength', 'power', 'weak', 'strong', 'endure', 'overcome']
    };

    for (const [theme, keywords] of Object.entries(themeMatches)) {
      if (keywords.some(kw => topicLower.includes(kw))) {
        const verses = VERSE_DATABASE[theme];
        if (verses && verses.length > 0) {
          return verses[Math.floor(Math.random() * verses.length)];
        }
      }
    }

    // Default to grace theme
    const graceVerses = VERSE_DATABASE.grace;
    return graceVerses[Math.floor(Math.random() * graceVerses.length)];
  },

  getHashtags(platform, topic, app) {
    const platformTags = HASHTAG_SUGGESTIONS[platform] || HASHTAG_SUGGESTIONS.x;
    const topicLower = topic.toLowerCase();

    let tags = [];

    // Add faith tags
    if (platformTags.faith) {
      tags = [...tags, ...platformTags.faith.slice(0, 2)];
    }

    // Add topic-specific tags
    if (topicLower.includes('mental') || topicLower.includes('anxiety')) {
      tags = [...tags, ...(platformTags.mentalhealth || []).slice(0, 2)];
    }
    if (topicLower.includes('archaeolog') || topicLower.includes('history')) {
      tags = [...tags, ...(platformTags.archaeology || []).slice(0, 2)];
    }

    // Add platform-specific trending tags for TikTok
    if (platform === 'tiktok' && platformTags.youth) {
      tags = [...tags, '#fyp'];
    }

    // Remove duplicates
    return [...new Set(tags)];
  },

  replacePlaceholders(text, data) {
    const { topic, verse, audience, app, notes } = data;

    let result = text
      .replace(/{topic}/g, topic || 'this')
      .replace(/{verse}/g, verse ? verse.ref : 'Scripture')
      .replace(/{quote}/g, verse ? verse.text.substring(0, 100) : '')
      .replace(/{audience}/g, audience || 'you')
      .replace(/{app}/g, app === 'bible' ? 'Bible' : 'Map');

    // Handle optional placeholders
    result = result
      .replace(/{[^}]+}/g, '');

    return result.trim();
  },

  truncateContent(content, maxLength) {
    if (content.length <= maxLength) return content;

    // Find last complete sentence or line that fits
    const truncated = content.substring(0, maxLength - 3);
    const lastNewline = truncated.lastIndexOf('\n');
    const lastPeriod = truncated.lastIndexOf('.');

    const cutPoint = Math.max(lastNewline, lastPeriod);
    if (cutPoint > maxLength * 0.7) {
      return truncated.substring(0, cutPoint + 1) + '...';
    }

    return truncated + '...';
  },

  // ===========================================
  // CLAUDE API INTEGRATION (STUB)
  // ===========================================

  async generateWithAI(params) {
    const settings = Storage.getSettings();

    if (!settings.claudeApiKey) {
      // Fall back to template-based generation
      return this.generate(params, 3);
    }

    // This is a stub for Claude API integration
    // In production, this would make an API call
    console.log('Claude API integration placeholder');
    console.log('API Key configured:', settings.claudeApiKey.substring(0, 10) + '...');

    // For now, return template-based generation
    return this.generate(params, 3);
  },

  // ===========================================
  // EXPORT/UTILITY
  // ===========================================

  formatForCopy(content) {
    if (content.type === 'post') {
      return content.content;
    }

    if (content.type === 'video') {
      let text = '=== VIDEO SCRIPT ===\n\n';
      for (const [section, value] of Object.entries(content.script)) {
        text += `[${section.toUpperCase()}]\n${value}\n\n`;
      }
      text += `\nDuration: ${content.duration}\n`;
      text += `Verse: ${content.verse || 'N/A'}\n`;
      return text;
    }

    if (content.type === 'thread') {
      return content.posts.map(p => `Tweet ${p.number}:\n${p.content}`).join('\n\n---\n\n');
    }

    if (content.type === 'carousel') {
      return content.slides.map(s => `Slide ${s.number} (${s.type}):\n${s.headline}\n${s.body || ''}`).join('\n\n---\n\n');
    }

    return JSON.stringify(content, null, 2);
  },

  getCanvaLink(content) {
    // Generate a Canva template link based on content type
    const baseUrl = 'https://www.canva.com/create/';

    if (content.type === 'video' || content.platform === 'tiktok' || content.platform === 'youtube') {
      return baseUrl + 'videos/';
    }

    if (content.type === 'carousel') {
      return baseUrl + 'instagram-posts/';
    }

    return baseUrl + 'social-media-graphics/';
  }
};
