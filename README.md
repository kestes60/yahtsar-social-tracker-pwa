# Yahtsar Social Tracker PWA

A **Post & Content Builder** dashboard for faith-based social media content creation across X/LinkedIn/Reddit/TikTok/YouTube. Designed for edgy youth outreach with a curse-to-cross narrative approach.

## Features

### Post Tracker
- Track posts/videos with title, URL, date, and platform
- Status management: Draft → Scheduled → Posted
- Manual analytics: likes, views, comments, shares
- Filter by platform, status, and app type
- Search functionality

### Content Creator
Generate content variations for:
- **Social Posts**: Platform-optimized with character limits and hashtags
- **Video Scripts**: 15-90 second scripts with storyboards
- **Threads**: Multi-post threads for X
- **Carousels**: Multi-slide content for LinkedIn/Instagram

Tone options:
- **Edgy** (Youth Outreach) - Raw, no-judgment approach
- Professional
- Inspirational
- Educational
- Conversational

Target audiences:
- Young Secular
- Young Christian
- General Audience
- Academic/Scholarly
- Faith Seekers

### Idea Bank
**20 starter ideas included:**

#### Bible Posts (5)
1. John 3:16 - The Ultimate Plot Twist
2. Psalm 23 - Mental Health Era
3. Romans 8:28 - When Life Hits Different
4. Proverbs 3:5-6 - Trust Issues Edition
5. Jeremiah 29:11 - Context Check

#### Map Posts (5)
1. Jerusalem - 5000 Years of Drama
2. Dead Sea Scrolls Discovery Story
3. Babylon to Rome - Empire Speedrun
4. Exodus Route Debate
5. Paul's Travel Blog (Ancient Influencer)

#### Bible Videos (5)
1. Born Cursed? - The Freedom Arc
2. Religious Trauma Response
3. Prodigal Son - Modern Remix
4. Anxiety vs. Philippians 4:6-7
5. David's Fall - Cancel Culture BC

#### Map Videos (5)
1. Sodom Discovery? - Archaeological Tea
2. Temple Mount Layers
3. Hezekiah's Tunnel - Engineering Flex
4. Jericho Walls - What Actually Fell
5. Nineveh - Netflix Documentary Vibes

### Analytics Dashboard
- Total posts, views, likes, comments stats
- Platform performance breakdown
- Engagement over time chart
- Top performing posts

### Notifications
- Daily content reminders
- Weekly review reminders
- Scheduled post alerts
- Browser notification support

## Quick Start

### Running Locally

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd yahtsar-social-tracker-pwa
   ```

2. **Serve with any HTTP server**
   ```bash
   # Using Python
   python -m http.server 8080

   # Using Node.js
   npx serve

   # Using PHP
   php -S localhost:8080
   ```

3. **Open in browser**
   ```
   http://localhost:8080
   ```

### Installing as PWA

1. Open the app in Chrome/Edge
2. Click the install icon in the address bar
3. Or use menu → "Install Yahtsar Social"

## Usage Examples

### Generate TikTok Content for John 3:16

1. Go to **Creator** tab
2. Set:
   - App: Bible App
   - Platform: TikTok
   - Content Type: Video Script
   - Tone: Edgy (Youth Outreach)
   - Target: Young Secular
   - Topic: `John 3:16`
3. Click **"Gen 3 Variations"**

**Example Output:**

```
=== VIDEO SCRIPT (15-30s) ===

[HOOK]
"God hates you? Nah."

[TENSION]
That's what they told you. That's not what John 3:16 says.

[RESOLUTION]
John 3:16: "For God so loved the world..." - Freedom isn't earned. It's given.

[CTA]
Link in bio for the full passage.
```

### Generate X Thread for Archaeology Content

1. Go to **Creator** tab
2. Set:
   - App: Map App
   - Platform: X (Twitter)
   - Content Type: Thread
   - Tone: Educational
   - Topic: `Dead Sea Scrolls`
3. Click **"Gen 3 Variations"**

### Track a Posted Video

1. Go to **Tracker** tab
2. Click **"Add Post"**
3. Fill in:
   - Title: "Born Cursed? TikTok"
   - Platform: TikTok
   - App: Bible App
   - URL: `https://tiktok.com/@yahtsar/...`
   - Status: Posted
4. Add analytics:
   - Views: 1500
   - Likes: 234
   - Comments: 45
5. Click **"Save Post"**

### Use an Idea from the Bank

1. Go to **Ideas** tab
2. Click on any idea card
3. Automatically fills Creator form
4. Customize and generate

## Platform Optimization

### X (Twitter)
- Max 280 characters
- 3 hashtags recommended
- Thread support for longer content

### TikTok
- 15-60 second scripts
- Hook-first structure
- Trending hashtags (#fyp, #christiantiktok)

### LinkedIn
- Professional tone adaptation
- 3000 character limit
- Thought leadership format

### YouTube
- Longer scripts (60-90s+)
- Detailed descriptions
- SEO-optimized hashtags

### Reddit
- No hashtags
- Discussion-oriented format
- Source citing

## Export & Backup

### Export Data
Settings → Export All Data

Exports JSON file with:
- All posts
- Custom ideas
- Settings
- Generation history

### Import Data
Settings → Import Data → Select JSON file

### Clear Data
Settings → Clear All Data (requires confirmation)

## Technical Details

### Storage
All data stored in `localStorage`:
- `yahtsar_posts` - Post tracking data
- `yahtsar_ideas` - Custom user ideas
- `yahtsar_settings` - App settings
- `yahtsar_generated_history` - Last 50 generations

### Offline Support
Service worker caches:
- HTML, CSS, JS files
- Google Fonts
- App icons

Works fully offline after first load.

### No Backend Required
- All processing done client-side
- Static template-based generation
- Optional Claude API integration (stub ready)

## Claude API Integration (Optional)

To enable AI-enhanced content generation:

1. Go to **Settings**
2. Enter your Claude API key
3. Save settings

Note: This is a stub - actual API calls would need server-side implementation for security.

## File Structure

```
yahtsar-social-tracker-pwa/
├── index.html           # Main app HTML
├── manifest.json        # PWA manifest
├── sw.js               # Service worker
├── styles/
│   └── main.css        # All styles
├── js/
│   ├── app.js          # Main application logic
│   ├── storage.js      # localStorage operations
│   ├── templates.js    # Content templates & ideas
│   ├── generator.js    # Content generation engine
│   ├── analytics.js    # Chart rendering
│   └── notifications.js # Reminder system
├── icons/
│   └── icon-*.png      # PWA icons
└── README.md           # This file
```

## Content Philosophy

The generator is built around:

1. **Edgy Youth Outreach** - Meet people where they are
2. **Curse-to-Cross Narrative** - Acknowledge struggle, offer grace
3. **No Judgment** - Focus on love, not condemnation
4. **Context First** - Proper biblical/historical context
5. **Evidence-Based** - Archaeological and textual support

Example hooks:
- "God hates you? Nah, He died for you."
- "Born cursed? God took it - John 3:16"
- "The church hurt you. But have you read what Jesus said about religious leaders?"

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13.1+
- Edge 80+

PWA features require HTTPS in production.

## License

MIT License - Free to use and modify.

---

Built for **Yahtsar** - Faith-based apps for the modern era.
