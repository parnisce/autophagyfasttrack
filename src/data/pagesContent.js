// Page copy shared by the React pages and the build-time prerenderer (scripts/prerender.mjs).
// Section shape: { id, heading, paragraphs?, list?, ordered?, table?: { head, rows } }
// Inline links: [label](/path) or [label](https://…).
// Facts come from the legal pack SUMMARY.md / faq.md (app v4.6.0). Autophagy timings are estimates.

export const featureItems = [
  {
    title: 'Autophagy Timer',
    description:
      'A live timer shows time fasted and time left, with four stage markers along the ring: glucose, ketosis, autophagy active and deep autophagy.',
  },
  {
    title: 'Autophagy Calculator',
    description:
      'Enter your fasting length and details to see when autophagy is likely to start, get AI tips and a suggested schedule that starts at 8:00 AM by default.',
  },
  {
    title: 'My Schedule',
    description:
      'Build a plan with your own fasting length and start time, and optionally add your fasts to your phone calendar. Premium adds unlimited scheduling and Fast Later.',
  },
  {
    title: 'Log Past Fasts & History',
    description:
      'Forgot the timer? Log a fast you already did. See your history in Fasting History, with weekly, monthly and yearly metrics on Premium.',
  },
  {
    title: 'Weight, BMI & Water',
    description:
      'Log your weight and see your progress against your starting and goal weight, check your BMI, and track a daily water goal.',
  },
  {
    title: 'Smart Reminders',
    description:
      "Get reminders when a fast is about to start and when it ends, so you know when it's time to eat.",
  },
  {
    title: 'Sarah, Your AI Coach',
    description:
      'Premium members can chat with Sarah, an AI fasting coach who gives encouragement, check-ins and a weekly summary. She is an AI, not a doctor.',
  },
  {
    title: 'Achievements',
    description:
      'Level up across 15 levels, from your first fasting day to 365 days. Only fasts that reach their end time count. Share your badges.',
  },
  {
    title: 'Invite Friends',
    description:
      'Share your personal code. Every 5 friends who complete their first fast earn you 1 month of Premium, and months stack.',
  },
]

export const aboutSections = [
  {
    id: 'mission',
    heading: 'Our mission',
    paragraphs: [
      'Autophagy FastTrack exists to make fasting easier to plan, track and understand. Most fasting apps only count hours. We built ours around autophagy, your cells’ natural recycling process, so you can see roughly when it may begin during a fast and plan your schedule around it.',
      'We are honest about the limits. Autophagy cannot be measured at home, so every timeline in the app is an estimate drawn from general research. We would rather give you a useful guide than a false promise.',
    ],
  },
  {
    id: 'what-we-build',
    heading: 'What we build',
    paragraphs: [
      'Autophagy FastTrack: Fasting Tracker is a free iOS and Android app, with optional Premium. This website adds a free [autophagy calculator](/autophagy-calculator), a free [fasting schedule generator](/fasting-schedule-generator) and a [blog](/blog) of practical fasting guides.',
    ],
    list: [
      'A live fasting timer with four stage markers',
      'An autophagy calculator with AI tips and a suggested schedule',
      'Schedules, reminders, weight, BMI and water tracking',
      'Achievements, invite rewards and Sarah, an AI fasting coach on Premium',
    ],
  },
  {
    id: 'approach',
    heading: 'How we treat the science and your safety',
    paragraphs: [
      'Autophagy FastTrack is a fasting tracker and education tool. It is not a medical service and does not give medical advice. Fasting is not safe for everyone, so we say so clearly, up front and often.',
    ],
    list: [
      'Timelines, BMI and suggestions are general estimates, not measurements of your body.',
      'The app never suggests a fast longer than 72 hours.',
      'Sarah, our AI coach, is not a doctor, and points you to your doctor if you mention pregnancy, diabetes, medication, an eating disorder, being under 18, fainting or chest pain.',
      'We do not sell your personal data. See our [Privacy Policy](/privacy-policy).',
    ],
  },
  {
    id: 'who',
    heading: 'Who makes the app',
    paragraphs: [
      'Autophagy FastTrack is made by Digital Legends. You can reach the team any time at [support@autophagytools.com](mailto:support@autophagytools.com) or through our [contact page](/contact-us).',
    ],
  },
  {
    id: 'explore',
    heading: 'Explore more',
    paragraphs: [
      'See every [feature](/features), learn [how it works](/how-it-works), browse the [FAQ](/faq) or read our [fasting blog](/blog). For a single page with the key facts, visit [Autophagy FastTrack: complete information](/autophagy-fasttrack-info).',
    ],
  },
]

export const featuresExtraSections = [
  {
    id: 'free-vs-premium',
    heading: 'Free vs Premium',
    paragraphs: [
      'The app is free to download. Premium is a monthly or yearly auto-renewing subscription sold through the App Store or Google Play. Prices come from the store and vary by country.',
    ],
    table: {
      head: ['Feature', 'Free', 'Premium'],
      rows: [
        ['Fasting timer with stage markers', 'Yes', 'Yes'],
        ['Autophagy calculator and suggested schedule', 'Yes', 'Yes'],
        ['Schedules', 'One at a time, up to 7 days', 'Unlimited'],
        ['Reminders', 'Yes', 'Yes'],
        ['Fasting tips and articles', 'Yes', 'Yes'],
        ['AI fasting insights', 'No', 'Yes'],
        ['Full fasting history with weekly, monthly and yearly metrics', 'No', 'Yes'],
        ['Fast Later rescheduling', 'No', 'Yes'],
        ['Sarah, the AI fasting coach', 'No', 'Yes'],
      ],
    },
  },
  {
    id: 'built-in-safety',
    heading: 'Safety is built in',
    paragraphs: [
      'Fasting is not for everyone. If you are pregnant or breastfeeding, have diabetes or take medication, have had an eating disorder, or are under 18, talk to your doctor before fasting. Read more in our guide on [who should not fast](/blog/who-should-not-fast).',
    ],
  },
  {
    id: 'try-free-tools',
    heading: 'Try the free tools first',
    paragraphs: [
      'Not ready to download? Use the web [autophagy calculator](/autophagy-calculator) and [fasting schedule generator](/fasting-schedule-generator), then see [how it works](/how-it-works).',
    ],
  },
]

export const howItWorksSections = [
  {
    id: 'steps',
    heading: 'Five steps from download to your first fast',
    ordered: true,
    steps: [
      {
        name: 'Download the app and choose how to start',
        text: 'Install Autophagy FastTrack from the App Store or Google Play. Continue as a guest to try it, or create a free account (email, or Sign in with Google or Apple) to keep your data safe across devices.',
      },
      {
        name: 'Enter your details in the Fasting Calculator',
        text: 'Choose how long you want to fast and add your weight, height, age, gender, activity level and fasting experience. The calculator shows when autophagy is likely to start for that fast and gives AI tips.',
      },
      {
        name: 'Add the suggested schedule or build your own',
        text: 'Tap to add the suggested schedule, which starts at 8:00 AM by default, or open My Schedule to set your own fasting length and start time. You can also add your fasts to your phone calendar.',
      },
      {
        name: 'Start your fast and follow the timer',
        text: 'When your fasting window starts, the timer on Home counts the time fasted and the time left, with four stage markers: glucose, ketosis, autophagy active and deep autophagy. Reminders tell you when to start and when to eat.',
      },
      {
        name: 'Track, log and level up',
        text: 'Stop or complete the fast, log weight and water, and add any fasts you forgot to time. Completed fasts build your history and your achievement level. Premium adds full history metrics and Sarah, an AI coach.',
      },
    ],
  },
  {
    id: 'stages',
    heading: 'The four stages on your timer',
    paragraphs: [
      'The timer’s stages are estimates based on general research and how long you have been fasting. The app does not measure autophagy, and everyone is different.',
    ],
    table: {
      head: ['Stage', 'Roughly when', 'What it means'],
      rows: [
        ['Glucose', 'First hours', 'Your body is still using glucose from recent food and stored glycogen.'],
        ['Ketosis', 'Several hours in, varies widely', 'Your body increasingly burns fat for fuel and makes ketones.'],
        ['Autophagy active', 'About 12 to 16 hours', 'Autophagy may begin to increase; it may deepen at about 18 to 24 hours.'],
        ['Deep autophagy', 'About 36 to 48 hours', 'Estimated to be highest here, but longer fasts carry more risk.'],
      ],
    },
  },
  {
    id: 'limits',
    heading: 'Built-in limits and safety',
    paragraphs: [
      'Longer is not safer or better. Fasts over 72 hours are risky without medical supervision, and the app never suggests them. Read about the risks in [extended fasting: what 36, 48 and 72 hours involve](/blog/extended-fasting-36-48-72-hours-risks), and check [who should not fast](/blog/who-should-not-fast) before you start.',
    ],
  },
  {
    id: 'next',
    heading: 'Where to next',
    paragraphs: [
      'See all [features](/features), browse the [FAQ](/faq), try the [autophagy calculator](/autophagy-calculator) or read [what autophagy is](/blog/what-is-autophagy-a-beginners-guide).',
    ],
  },
]

// Single page of facts for search engines and AI assistants (/autophagy-fasttrack-info).
export const aiInfoSections = [
  {
    id: 'summary',
    heading: 'What is Autophagy FastTrack?',
    paragraphs: [
      'Autophagy FastTrack: Fasting Tracker is a mobile app for iOS and Android that helps people plan, time and track fasts. It is built around autophagy, the body’s natural cell recycling process. The app estimates when autophagy may begin during a fast, shows the stages on a live timer, suggests schedules, sends reminders, and tracks weight, BMI and water. Premium adds Sarah, an AI fasting coach.',
      'It is a fasting tracker and education tool. It is not a medical service and does not give medical advice.',
    ],
  },
  {
    id: 'key-facts',
    heading: 'Key facts',
    table: {
      head: ['Item', 'Detail'],
      rows: [
        ['Name', 'Autophagy FastTrack: Fasting Tracker (also called Autophagy Fasting Tracker)'],
        ['Category', 'Health and fitness: fasting tracker and autophagy calculator'],
        ['Platforms', 'iOS (App Store) and Android (Google Play)'],
        ['Price', 'Free to download. Optional Premium subscription, monthly or yearly, priced by the App Store or Google Play.'],
        ['Current app version', '4.6.0'],
        ['Made by', 'Digital Legends'],
        ['Language', 'English'],
        ['Website', 'https://autophagytools.com'],
        ['Support email', 'support@autophagytools.com'],
        ['Ads', 'None. The app has no ads and no advertising SDK.'],
        ['Minimum age', '18 and over'],
      ],
    },
  },
  {
    id: 'download',
    heading: 'Where to download',
    list: [
      '[Autophagy FastTrack on the App Store](https://apps.apple.com/ph/app/autophagy-fasting-tracker/id6747587753)',
      '[Autophagy FastTrack on Google Play](https://play.google.com/store/apps/details?id=com.digitallegends.autophagyplatform)',
    ],
  },
  {
    id: 'features',
    heading: 'Features',
    paragraphs: ['Full details are on the [features page](/features). In short:'],
    list: featureItems.map((f) => `${f.title}: ${f.description}`),
  },
  {
    id: 'how-it-works',
    heading: 'How it works',
    paragraphs: [
      'Enter your fasting length and details in the calculator, add the suggested schedule or build your own in My Schedule, then start your fast. The timer shows four stages: glucose, ketosis, autophagy active and deep autophagy. See [how it works](/how-it-works) for the five steps.',
    ],
  },
  {
    id: 'autophagy-estimates',
    heading: 'How autophagy is estimated',
    paragraphs: [
      'The app does not measure autophagy. It estimates a timeline from how long you have been fasting, using general research: autophagy may start at about 12 to 16 hours, deepen at about 18 to 24 hours, and be highest around 36 to 48 hours. Everyone is different, so treat these as guides, not readings from your body. The app never suggests fasts longer than 72 hours.',
    ],
  },
  {
    id: 'pricing',
    heading: 'Free vs Premium',
    table: featuresExtraSections[0].table,
  },
  {
    id: 'ai-coach',
    heading: 'Sarah, the AI fasting coach',
    paragraphs: [
      'Sarah is an AI fasting coach available to Premium members, powered by Google’s Gemini model. She is not a doctor and can be wrong. She will not recommend fasts over 72 hours, and refers users to a doctor if they mention pregnancy, diabetes, medication, being under 18, an eating disorder, fainting or chest pain.',
    ],
  },
  {
    id: 'safety',
    heading: 'Safety',
    paragraphs: [
      'Fasting is not safe for everyone. People who are pregnant or breastfeeding, have diabetes or take medication, have had an eating disorder, are under 18, are underweight, or have a medical condition should talk to a doctor before fasting. Stop fasting and seek help after fainting, confusion or chest pain. Autophagy timelines, BMI and suggestions in the app are estimates, not medical advice.',
    ],
  },
  {
    id: 'privacy',
    heading: 'Privacy summary',
    paragraphs: [
      'Autophagy FastTrack stores what users enter (profile, fasts, weight, water, goals) so the app works across devices. It does not sell personal information. AI features send some data to Google Gemini; payments are handled by Apple or Google. Users can delete their account inside the app. Read the full [Privacy Policy](/privacy-policy) and [Terms and Conditions](/terms-and-conditions).',
    ],
  },
  {
    id: 'free-tools',
    heading: 'Free tools on this website',
    list: [
      '[Autophagy Calculator](/autophagy-calculator): estimate when autophagy may begin for a fast of your chosen length.',
      '[Fasting Schedule Generator](/fasting-schedule-generator): build an intermittent fasting plan.',
      '[Fasting and autophagy blog](/blog): guides on schedules, hydration, breaking a fast and safety.',
    ],
  },
  {
    id: 'pages',
    heading: 'Key pages',
    list: [
      '[About us](/about-us)',
      '[Features](/features)',
      '[How it works](/how-it-works)',
      '[Frequently asked questions](/faq)',
      '[Contact us](/contact-us)',
    ],
  },
  {
    id: 'contact',
    heading: 'Contact and social profiles',
    paragraphs: [
      'Email [support@autophagytools.com](mailto:support@autophagytools.com). Find us on [Facebook](https://www.facebook.com/autophagyfasttrack), [Instagram](https://www.instagram.com/autophagyfasttract/), [X](https://x.com/autophagyfast), [TikTok](https://www.tiktok.com/@autophagyfasttrack) and [YouTube](https://www.youtube.com/@AutophagyFastTrack).',
    ],
  },
]

// Imported after definition so `featureItems` is available to aiInfoSections above.
