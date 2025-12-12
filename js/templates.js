/**
 * Yahtsar Social Tracker - Content Templates
 * 20 Starter Ideas (10 Posts, 10 Videos) + Generation Templates
 */

// ===========================================
// STARTER IDEAS BANK
// ===========================================

const STARTER_IDEAS = [
  // =========================================
  // BIBLE APP - POST IDEAS (5)
  // =========================================
  {
    id: 'bible-post-1',
    title: 'John 3:16 - The Ultimate Plot Twist',
    description: 'Hook: "God hates you? Nah, He literally died for you." Use the verse to flip the narrative on religious trauma. End with app link to read full context.',
    category: 'bible-post',
    app: 'bible',
    type: 'post',
    platforms: ['x', 'tiktok', 'reddit'],
    tone: 'edgy',
    tags: ['grace', 'salvation', 'love']
  },
  {
    id: 'bible-post-2',
    title: 'Psalm 23 - Mental Health Era',
    description: 'Reframe "The Lord is my shepherd" for the anxiety generation. "Your brain is lying to you, but this ancient text had the receipts 3000 years ago."',
    category: 'bible-post',
    app: 'bible',
    type: 'post',
    platforms: ['x', 'linkedin', 'tiktok'],
    tone: 'edgy',
    tags: ['mentalhealth', 'anxiety', 'peace']
  },
  {
    id: 'bible-post-3',
    title: 'Romans 8:28 - When Life Hits Different',
    description: 'For the "everything happens for a reason" skeptics. Raw take on suffering + sovereignty without toxic positivity.',
    category: 'bible-post',
    app: 'bible',
    type: 'post',
    platforms: ['x', 'reddit'],
    tone: 'conversational',
    tags: ['suffering', 'purpose', 'hope']
  },
  {
    id: 'bible-post-4',
    title: 'Proverbs 3:5-6 - Trust Issues Edition',
    description: '"Trust in the Lord" hits different when you\'ve been let down by everyone. Address the trust wound before prescribing the verse.',
    category: 'bible-post',
    app: 'bible',
    type: 'post',
    platforms: ['x', 'tiktok'],
    tone: 'edgy',
    tags: ['trust', 'faith', 'healing']
  },
  {
    id: 'bible-post-5',
    title: 'Jeremiah 29:11 - Context Check',
    description: 'The most misquoted verse gets a reality check. "Plans to prosper" was written to EXILES. Sometimes God\'s plan includes the wilderness.',
    category: 'bible-post',
    app: 'bible',
    type: 'post',
    platforms: ['linkedin', 'reddit'],
    tone: 'educational',
    tags: ['context', 'truth', 'plans']
  },

  // =========================================
  // MAP APP - POST IDEAS (5)
  // =========================================
  {
    id: 'map-post-1',
    title: 'Jerusalem - 5000 Years of Drama',
    description: 'Thread/carousel: "One city. Three religions. Infinite beef." Walk through Jerusalem\'s layers with archaeological receipts.',
    category: 'map-post',
    app: 'map',
    type: 'thread',
    platforms: ['x', 'linkedin'],
    tone: 'educational',
    tags: ['jerusalem', 'archaeology', 'history']
  },
  {
    id: 'map-post-2',
    title: 'Dead Sea Scrolls Discovery Story',
    description: 'A goat herder accidentally found manuscripts that prove the Bible wasn\'t "edited by Constantine." Hook into the conspiracy theory crowd.',
    category: 'map-post',
    app: 'map',
    type: 'post',
    platforms: ['x', 'reddit', 'tiktok'],
    tone: 'edgy',
    tags: ['deadseascrolls', 'archaeology', 'evidence']
  },
  {
    id: 'map-post-3',
    title: 'Babylon to Rome - Empire Speedrun',
    description: 'Biblical timeline as a civilization speedrun. "Daniel survived FOUR kings. Your boss can\'t fire you that many times."',
    category: 'map-post',
    app: 'map',
    type: 'carousel',
    platforms: ['linkedin', 'x'],
    tone: 'conversational',
    tags: ['empires', 'timeline', 'daniel']
  },
  {
    id: 'map-post-4',
    title: 'Exodus Route Debate',
    description: 'Where did Israel actually cross? Show the scholarly debate with map visuals. "Even archaeologists argue about directions."',
    category: 'map-post',
    app: 'map',
    type: 'thread',
    platforms: ['x', 'reddit'],
    tone: 'educational',
    tags: ['exodus', 'routes', 'debate']
  },
  {
    id: 'map-post-5',
    title: 'Paul\'s Travel Blog (Ancient Influencer)',
    description: 'Reframe Paul\'s missionary journeys as ancient content creation. "This guy walked 10,000 miles for the algorithm (of souls)."',
    category: 'map-post',
    app: 'map',
    type: 'post',
    platforms: ['x', 'tiktok', 'linkedin'],
    tone: 'edgy',
    tags: ['paul', 'missions', 'travel']
  },

  // =========================================
  // BIBLE APP - VIDEO IDEAS (5)
  // =========================================
  {
    id: 'bible-video-1',
    title: 'Born Cursed? - The Freedom Arc',
    description: '15-30s TikTok: Hook "You were born under a curse" then flip to "But God took it - John 3:16." Curse-to-cross narrative arc with animated text.',
    category: 'bible-video',
    app: 'bible',
    type: 'video',
    platforms: ['tiktok', 'youtube'],
    tone: 'edgy',
    duration: '15-30s',
    tags: ['curse', 'freedom', 'salvation']
  },
  {
    id: 'bible-video-2',
    title: 'Religious Trauma Response',
    description: 'Acknowledge the hurt, then show who Jesus actually was. "The church hurt you. But have you read what Jesus said about religious leaders?"',
    category: 'bible-video',
    app: 'bible',
    type: 'video',
    platforms: ['tiktok', 'youtube'],
    tone: 'edgy',
    duration: '30-60s',
    tags: ['trauma', 'healing', 'jesus']
  },
  {
    id: 'bible-video-3',
    title: 'Prodigal Son - Modern Remix',
    description: 'Update the parable for 2024. "Blew your inheritance on OF subs? God\'s still waiting." Raw, no judgment, pure grace.',
    category: 'bible-video',
    app: 'bible',
    type: 'video',
    platforms: ['tiktok', 'youtube'],
    tone: 'edgy',
    duration: '30-45s',
    tags: ['prodigal', 'grace', 'return']
  },
  {
    id: 'bible-video-4',
    title: 'Anxiety vs. Philippians 4:6-7',
    description: 'NOT "just pray more." Validate the struggle, then show the actual practice. "Your anxiety is valid AND there\'s ancient wisdom for it."',
    category: 'bible-video',
    app: 'bible',
    type: 'video',
    platforms: ['tiktok', 'youtube'],
    tone: 'conversational',
    duration: '45-60s',
    tags: ['anxiety', 'peace', 'practice']
  },
  {
    id: 'bible-video-5',
    title: 'David\'s Fall - Cancel Culture BC',
    description: '"King commits adultery, murder, coverup. Still called \'man after God\'s heart.\' What?" Explore redemption without excusing behavior.',
    category: 'bible-video',
    app: 'bible',
    type: 'video',
    platforms: ['tiktok', 'youtube'],
    tone: 'edgy',
    duration: '45-60s',
    tags: ['david', 'redemption', 'grace']
  },

  // =========================================
  // MAP APP - VIDEO IDEAS (5)
  // =========================================
  {
    id: 'map-video-1',
    title: 'Sodom Discovery? - Archaeological Tea',
    description: 'Recent excavation claims at Tall el-Hammam. "Scientists found a city destroyed by... airburst?" Let the evidence speak.',
    category: 'map-video',
    app: 'map',
    type: 'video',
    platforms: ['youtube', 'tiktok'],
    tone: 'educational',
    duration: '60-90s',
    tags: ['sodom', 'archaeology', 'discovery']
  },
  {
    id: 'map-video-2',
    title: 'Temple Mount Layers',
    description: 'What\'s actually under the Temple Mount? 3D visualization of historical layers. "3000 years of history in one location."',
    category: 'map-video',
    app: 'map',
    type: 'video',
    platforms: ['youtube', 'tiktok'],
    tone: 'educational',
    duration: '45-60s',
    tags: ['temple', 'jerusalem', 'layers']
  },
  {
    id: 'map-video-3',
    title: 'Hezekiah\'s Tunnel - Engineering Flex',
    description: '700 BC engineering that still works. "Ancient Israel built better infrastructure than your city." Walk-through visualization.',
    category: 'map-video',
    app: 'map',
    type: 'video',
    platforms: ['youtube', 'tiktok'],
    tone: 'edgy',
    duration: '30-45s',
    tags: ['hezekiah', 'tunnel', 'engineering']
  },
  {
    id: 'map-video-4',
    title: 'Jericho Walls - What Actually Fell',
    description: 'Archaeological findings about Jericho\'s destruction. "The walls fell OUTWARD. That\'s weird." Science meets narrative.',
    category: 'map-video',
    app: 'map',
    type: 'video',
    platforms: ['youtube', 'tiktok'],
    tone: 'educational',
    duration: '45-60s',
    tags: ['jericho', 'walls', 'evidence']
  },
  {
    id: 'map-video-5',
    title: 'Nineveh - Netflix Documentary Vibes',
    description: 'Rise and fall of Assyria\'s capital. "The empire that terrified everyone... found buried under a hill." Dramatic retelling.',
    category: 'map-video',
    app: 'map',
    type: 'video',
    platforms: ['youtube', 'tiktok'],
    tone: 'conversational',
    duration: '60-90s',
    tags: ['nineveh', 'assyria', 'fall']
  }
];

// ===========================================
// POST TEMPLATES BY PLATFORM
// ===========================================

const POST_TEMPLATES = {
  x: {
    maxLength: 280,
    hashtagLimit: 3,
    templates: {
      edgy: [
        `{hook}\n\n{verse_context}\n\n{cta}\n\n{hashtags}`,
        `Hot take: {controversial_opener}\n\nBut read {verse} and tell me I'm wrong.\n\n{cta}`,
        `POV: {scenario}\n\n{verse} hits different now.\n\n{hashtags}`
      ],
      professional: [
        `Reflecting on {topic} through {verse}.\n\n{insight}\n\n{cta}`,
        `{statistic_or_fact}\n\nAncient wisdom from {verse}:\n"{quote}"\n\n{hashtags}`
      ],
      inspirational: [
        `Reminder: {uplifting_truth}\n\n{verse}\n\n{cta} {hashtags}`,
        `When {struggle}, remember:\n\n"{quote}" - {verse}\n\n{hashtags}`
      ]
    }
  },
  linkedin: {
    maxLength: 3000,
    hashtagLimit: 5,
    templates: {
      professional: [
        `{thought_leadership_hook}\n\n{personal_story}\n\n{lesson_from_verse}\n\nThe verse that changed my perspective: {verse}\n\n{call_to_discussion}\n\n{hashtags}`,
        `I used to think {old_belief}.\n\nThen I encountered {verse}.\n\n{transformation_story}\n\n{actionable_insight}\n\n{cta}`
      ],
      educational: [
        `{fascinating_fact}\n\nHistorical context:\n{context}\n\nModern application:\n{application}\n\nSource: {verse}\n\n{hashtags}`
      ]
    }
  },
  reddit: {
    maxLength: 40000,
    hashtagLimit: 0,
    templates: {
      edgy: [
        `{provocative_title}\n\nBefore you downvote, hear me out.\n\n{balanced_argument}\n\n{verse_in_context}\n\n{open_question}`,
        `Unpopular opinion: {hot_take}\n\n{supporting_evidence}\n\nThoughts?`
      ],
      educational: [
        `{informative_title}\n\nI've been studying {topic} and found something interesting.\n\n{detailed_explanation}\n\n{sources_including_verse}\n\nHappy to discuss in comments.`
      ]
    }
  },
  tiktok: {
    maxLength: 2200,
    hashtagLimit: 5,
    templates: {
      edgy: [
        `{viral_hook}\n\n{quick_explanation}\n\n{twist}\n\nLink in bio to explore {verse}\n\n{hashtags}`,
        `Wait for it... {setup}\n\n{punchline}\n\n{verse} literally said this.\n\n{hashtags}`
      ],
      conversational: [
        `Storytime: {relatable_scenario}\n\n{how_verse_applies}\n\n{soft_cta}\n\n{hashtags}`
      ]
    }
  },
  youtube: {
    maxLength: 5000,
    hashtagLimit: 15,
    templates: {
      educational: [
        `{title}\n\n{hook_paragraph}\n\nIn this video:\n{bullet_points}\n\n{detailed_description}\n\nVerses referenced:\n{verse_list}\n\n{cta}\n\n{hashtags}`,
      ],
      conversational: [
        `{casual_intro}\n\n{personal_connection}\n\n{what_to_expect}\n\nTimestamps:\n{timestamps}\n\n{engagement_cta}\n\n{hashtags}`
      ]
    }
  }
};

// ===========================================
// VIDEO SCRIPT TEMPLATES
// ===========================================

const VIDEO_TEMPLATES = {
  '15-30s': {
    structure: ['hook', 'tension', 'resolution', 'cta'],
    templates: {
      edgy: {
        hook: [
          `"You were born broken."`,
          `"God hates you? Nah."`,
          `"Religion ruined you?"`,
          `"Feeling cursed?"`,
          `"Everyone's given up on you."`
        ],
        tension: [
          `That's what they told you. That's not what {verse} says.`,
          `The church failed you. But Jesus never did.`,
          `You've heard the condemnation. Now hear the truth.`,
          `The curse was real. But it's been lifted.`
        ],
        resolution: [
          `{verse}: "{quote}" - Freedom isn't earned. It's given.`,
          `He died to break what you couldn't escape.`,
          `Grace means you don't have to perform anymore.`,
          `The story doesn't end with your failure.`
        ],
        cta: [
          `Read the full context - link in bio.`,
          `Yahtsar Bible App - see it for yourself.`,
          `This changed everything for me.`,
          `More in the app. Zero judgment.`
        ]
      },
      inspirational: {
        hook: [
          `"When you can't see the way forward..."`,
          `"In your darkest moment..."`,
          `"When hope feels impossible..."`,
          `"You're not alone in this."`
        ],
        tension: [
          `{verse} was written for exactly this.`,
          `3000 years ago, someone felt the same.`,
          `Ancient words for modern struggles.`
        ],
        resolution: [
          `"{quote}" - {verse}`,
          `This truth has survived empires. It'll survive your trial.`,
          `Breathe. Read. Believe.`
        ],
        cta: [
          `Explore more - Yahtsar Bible App`,
          `Link in bio for the full passage.`,
          `Save this for when you need it.`
        ]
      }
    }
  },
  '30-60s': {
    structure: ['hook', 'context', 'story', 'verse_tie_in', 'application', 'cta'],
    templates: {
      edgy: {
        hook: [
          `Let me tell you about the time God used a murderer.`,
          `The most "cancelled" person in history became a saint.`,
          `What if I told you the Bible is more explicit than you think?`,
          `Religious people HATED Jesus. Here's why.`
        ],
        context: [
          `{historical_context}`,
          `In {time_period}, {situation}.`,
          `The culture back then was {description}.`
        ],
        story: [
          `{narrative_arc}`,
          `So {character} was dealing with {struggle}...`,
          `Picture this: {scene_setting}`
        ],
        verse_tie_in: [
          `{verse} captures it: "{quote}"`,
          `That's when {verse} makes sense.`,
          `The text says: "{quote}" - {verse}`
        ],
        application: [
          `Sound familiar? That's because {modern_parallel}.`,
          `You've been there. God meets you there.`,
          `This isn't ancient history. This is your story.`
        ],
        cta: [
          `Full story in the Yahtsar Bible App.`,
          `Link in bio. Dive deeper.`,
          `Comment what resonated. Share if it hit.`
        ]
      }
    }
  },
  '60-90s': {
    structure: ['hook', 'context', 'deep_dive', 'evidence', 'application', 'call_to_action', 'outro'],
    templates: {
      educational: {
        hook: [
          `Archaeologists just found something that changes everything.`,
          `This {discovery} has been hidden for {years} years.`,
          `What they don't teach you about {topic}...`,
          `The evidence is literally in the ground.`
        ],
        context: [
          `For centuries, skeptics said {claim}.`,
          `{location} has been a mystery since {date}.`,
          `The Bible mentions {thing}, but where's the proof?`
        ],
        deep_dive: [
          `In {year}, {excavation_details}.`,
          `Researchers from {institution} uncovered {finding}.`,
          `The layers show {archaeological_evidence}.`
        ],
        evidence: [
          `{specific_evidence} matches {biblical_account}.`,
          `Carbon dating puts this at {date_range}.`,
          `Multiple independent sources confirm {fact}.`
        ],
        application: [
          `This matters because {significance}.`,
          `The text wasn't mythology. It was history.`,
          `Faith and evidence aren't enemies.`
        ],
        call_to_action: [
          `Explore the full excavation in the Yahtsar Map App.`,
          `See the 3D reconstruction - link in bio.`,
          `Subscribe for more archaeological deep dives.`
        ],
        outro: [
          `What they found next will blow your mind. Part 2 coming.`,
          `History is still being uncovered. Stay curious.`,
          `The stones cry out. Are you listening?`
        ]
      }
    }
  }
};

// ===========================================
// VERSE DATABASE (Sample for generation)
// ===========================================

const VERSE_DATABASE = {
  grace: [
    { ref: 'John 3:16', text: 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.' },
    { ref: 'Ephesians 2:8-9', text: 'For it is by grace you have been saved, through faith—and this is not from yourselves, it is the gift of God—not by works, so that no one can boast.' },
    { ref: 'Romans 5:8', text: 'But God demonstrates his own love for us in this: While we were still sinners, Christ died for us.' },
    { ref: 'Titus 3:5', text: 'He saved us, not because of righteous things we had done, but because of his mercy.' }
  ],
  anxiety: [
    { ref: 'Philippians 4:6-7', text: 'Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.' },
    { ref: 'Psalm 23:4', text: 'Even though I walk through the darkest valley, I will fear no evil, for you are with me.' },
    { ref: '1 Peter 5:7', text: 'Cast all your anxiety on him because he cares for you.' },
    { ref: 'Isaiah 41:10', text: 'So do not fear, for I am with you; do not be dismayed, for I am your God.' }
  ],
  purpose: [
    { ref: 'Jeremiah 29:11', text: 'For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.' },
    { ref: 'Romans 8:28', text: 'And we know that in all things God works for the good of those who love him, who have been called according to his purpose.' },
    { ref: 'Proverbs 3:5-6', text: 'Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.' }
  ],
  redemption: [
    { ref: 'Isaiah 1:18', text: 'Though your sins are like scarlet, they shall be as white as snow; though they are red as crimson, they shall be like wool.' },
    { ref: '2 Corinthians 5:17', text: 'Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!' },
    { ref: 'Psalm 103:12', text: 'As far as the east is from the west, so far has he removed our transgressions from us.' }
  ],
  strength: [
    { ref: 'Isaiah 40:31', text: 'But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.' },
    { ref: 'Philippians 4:13', text: 'I can do all this through him who gives me strength.' },
    { ref: 'Psalm 46:1', text: 'God is our refuge and strength, an ever-present help in trouble.' }
  ]
};

// ===========================================
// HASHTAG SUGGESTIONS BY PLATFORM/TOPIC
// ===========================================

const HASHTAG_SUGGESTIONS = {
  x: {
    faith: ['#Faith', '#Jesus', '#Bible'],
    youth: ['#GenZ', '#Millennials', '#RealTalk'],
    archaeology: ['#Archaeology', '#History', '#Discovery'],
    mentalhealth: ['#MentalHealth', '#Anxiety', '#Hope']
  },
  tiktok: {
    faith: ['#christiantiktok', '#faith', '#jesustok', '#bibletok', '#christian'],
    youth: ['#fyp', '#relatable', '#realtalk', '#mindset', '#growth'],
    archaeology: ['#history', '#archaeology', '#learnontiktok', '#ancient', '#discovery'],
    mentalhealth: ['#mentalhealth', '#anxiety', '#healing', '#selfcare', '#hope']
  },
  linkedin: {
    faith: ['#Faith', '#Purpose', '#Inspiration', '#Leadership', '#Values'],
    professional: ['#PersonalGrowth', '#Mindset', '#Success', '#Motivation', '#Learning']
  },
  youtube: {
    faith: ['bible', 'christian', 'faith', 'jesus', 'god', 'church', 'worship', 'prayer'],
    archaeology: ['archaeology', 'history', 'ancient', 'discovery', 'excavation', 'israel', 'biblical'],
    educational: ['documentary', 'explained', 'learn', 'education', 'facts', 'evidence']
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    STARTER_IDEAS,
    POST_TEMPLATES,
    VIDEO_TEMPLATES,
    VERSE_DATABASE,
    HASHTAG_SUGGESTIONS
  };
}
