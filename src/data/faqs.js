// FAQ content. Source: legal pack faq.md (app v4.6.0). Every entry is shown on the
// homepage FAQ section and is also injected as FAQPage JSON-LD (see schema.js).
export const faqs = [
  // ── Getting started ─────────────────────────────────────────────
  {
    category: 'Getting started',
    q: 'What is Autophagy FastTrack?',
    a: `A fasting tracker built around autophagy, your body's natural cell clean-up process. It estimates when autophagy may begin during a fast, helps you plan fasting schedules, times your fasts, reminds you when to start and stop, and tracks your weight, BMI and water. Premium adds Sarah, an AI fasting coach.`,
  },
  {
    category: 'Getting started',
    q: 'What is autophagy and why does it matter?',
    a: `Autophagy is your body's natural process of cleaning out damaged cells and recycling their parts. It is thought to become more active during longer fasts, and knowing roughly when it may start helps you plan your fasts. These timings are general estimates, not measurements of your own body.`,
  },
  {
    category: 'Getting started',
    q: 'Do I need an account?',
    a: `You can continue as a guest to try the app. A free account (email, or Sign in with Google or Apple) keeps your data safe across devices and is needed for invite codes and to delete your data from inside the app.`,
  },
  {
    category: 'Getting started',
    q: 'How do I start my first fast?',
    a: `Open the Fasting Calculator, enter your details, and tap to add the suggested schedule. Or go to My Schedule and create your own. When your fasting window starts, the timer on Home counts you through it.`,
  },
  {
    category: 'Getting started',
    q: 'Is the app free?',
    a: `Yes, it's free to download. The free version includes the timer, the calculator with a suggested schedule, one schedule at a time (up to 7 days), reminders, fasting tips and articles. Premium unlocks more.`,
  },

  // ── Timer, calculator and schedules ─────────────────────────────
  {
    category: 'Timer, calculator and schedules',
    q: 'How does the timer work?',
    a: `When a fasting period in your schedule starts, Home shows a live timer counting the time fasted and the time left, with four stage markers along the ring: glucose, ketosis, autophagy active and deep autophagy.`,
  },
  {
    category: 'Timer, calculator and schedules',
    q: 'How does the app know when I enter autophagy?',
    a: `It doesn't measure it. The app estimates your autophagy timeline from how long you've been fasting, using general research (roughly: autophagy starts at 12–16 hours, deepens at 18–24 hours, and is highest around 36–48 hours). Everyone is different, so treat these as guides, not readings from your body.`,
  },
  {
    category: 'Timer, calculator and schedules',
    q: 'How does the Autophagy Calculator work?',
    a: `Enter how long you want to fast plus your weight, height, age, gender, activity level and fasting experience. The calculator shows when autophagy is likely to start for that fast and gives AI tips (made with Google Gemini). It also suggests a schedule.`,
  },
  {
    category: 'Timer, calculator and schedules',
    q: 'What time does the suggested schedule start?',
    a: `By default the suggested fast starts at 8:00 AM. You can change it before you add it to your schedule.`,
  },
  {
    category: 'Timer, calculator and schedules',
    q: 'Are longer fasts better?',
    a: `Not necessarily. Longer isn't safer or better for everyone. Fasts over 72 hours are risky without medical supervision, and the app never suggests them. Build up gradually.`,
  },
  {
    category: 'Timer, calculator and schedules',
    q: 'Can I personalise my fasting schedule and reminders?',
    a: `Yes. In My Schedule you can generate a plan with your own fasting length and start time. Free users can have one schedule at a time, up to 7 days. Premium removes these limits and adds Fast Later, which moves today's fast earlier or later.`,
  },
  {
    category: 'Timer, calculator and schedules',
    q: 'Can I add my fasts to my calendar?',
    a: `Yes, if you choose to. The app asks for calendar permission and writes your planned fasts to the calendar on your phone.`,
  },
  {
    category: 'Timer, calculator and schedules',
    q: 'Can I reset or start a new fasting plan?',
    a: `Yes. Stop the current schedule and generate a new one whenever you like. Your past completed fasts stay in your history.`,
  },
  {
    category: 'Timer, calculator and schedules',
    q: 'What happens if I stop a fast early?',
    a: `Tap Stop Fasting. You can tell us why (for example travel, health, menstruation or pregnancy) to get better insights. This is optional. A fast stopped early ends that schedule and doesn't count toward achievements. If you stopped because you felt unwell, eat and drink something and contact a doctor if you don't feel better.`,
  },
  {
    category: 'Timer, calculator and schedules',
    q: 'I forgot to use the timer. Can I log a fast I already did?',
    a: `Yes. Use Log previous fast in My Schedule and enter when it started and ended. Logged fasts count toward your history and achievements.`,
  },
  {
    category: 'Timer, calculator and schedules',
    q: 'Where can I see my history?',
    a: `Open Fasting History from the side menu. Premium shows your full fasting log with weekly, monthly and yearly metrics.`,
  },
  {
    category: 'Timer, calculator and schedules',
    q: 'What can I eat and drink during my fast?',
    a: `During fasting windows, most people stick to water, black coffee and plain tea. If you have a medical condition or take medication, ask your doctor what is right for you before you fast.`,
  },

  // ── Weight, BMI and water ───────────────────────────────────────
  {
    category: 'Weight, BMI and water',
    q: 'How do I track my weight?',
    a: `Log your weight from your Account. The app keeps your weight records, compares them with your starting and goal weight, and shows your progress.`,
  },
  {
    category: 'Weight, BMI and water',
    q: 'How is my BMI calculated?',
    a: `From the height and weight you enter: weight divided by height squared. BMI is a rough screening number. It doesn't account for muscle, age or body shape and isn't a diagnosis.`,
  },
  {
    category: 'Weight, BMI and water',
    q: 'How does water tracking work?',
    a: `Set a daily water goal and log what you drink. You'll see your progress for the day and your history.`,
  },

  // ── Notifications ───────────────────────────────────────────────
  {
    category: 'Notifications',
    q: 'What notifications will I get?',
    a: `Reminders when a fast is about to start and when it ends (time to eat), and, for Premium users, short check-ins from Sarah. You'll also see past alerts in Notifications in the side menu.`,
  },
  {
    category: 'Notifications',
    q: "I'm not getting reminders.",
    a: `Check that notifications are allowed for Autophagy FastTrack in your phone settings. On Android, also allow exact alarms and turn off battery optimisation for the app. Reminders are scheduled on your phone, so a phone that's off or in deep battery-saving mode may deliver them late.`,
  },
  {
    category: 'Notifications',
    q: 'How do I turn notifications off?',
    a: `Turn them off for Autophagy FastTrack in your phone's settings.`,
  },

  // ── Sarah ───────────────────────────────────────────────────────
  {
    category: 'Sarah, your AI fasting coach',
    q: 'Who is Sarah?',
    a: `Sarah is an AI fasting coach, available to Premium members. She knows your goal, schedules, streak, completed fasts and weight log. She can answer questions, give encouragement, send check-ins and a weekly summary, and suggest a daily fasting schedule (12–23 hours, starting 8:00 AM unless your routine suggests otherwise).`,
  },
  {
    category: 'Sarah, your AI fasting coach',
    q: 'Is Sarah a real person or a doctor?',
    a: `No. Sarah is an AI powered by Google's Gemini model. She is not a doctor and can be wrong. She won't recommend fasts over 72 hours. If you mention pregnancy, diabetes, medication, being under 18, an eating disorder, fainting or chest pain, she will tell you to talk to your doctor and won't suggest a schedule. If you have chest pain or are fainting, stop fasting and get medical help immediately.`,
  },
  {
    category: 'Sarah, your AI fasting coach',
    q: 'What does Sarah know about me, and where does it go?',
    a: `To answer, our server sends Google Gemini your first name, profile details (age, gender, height, weights, BMI, goals), coach goal, recent fasts and stop reasons, recent weight entries and your recent chat messages. It never sends your email, phone number or password. Please don't share anything in chat you'd rather keep private. Full details are in the Privacy Policy, section 5.`,
  },
  {
    category: 'Sarah, your AI fasting coach',
    q: 'Is there a limit on messages?',
    a: `Yes. There is a daily limit on AI replies to keep the service fair and affordable. Messages are up to 1,000 characters.`,
  },

  // ── Premium ─────────────────────────────────────────────────────
  {
    category: 'Premium and subscriptions',
    q: "What's included in Premium?",
    a: `Everything in the free version, plus: unlimited scheduling, AI fasting insights, full fasting history with weekly, monthly and yearly metrics, Fast Later rescheduling, and Sarah, the AI fasting coach.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'What can I do with the free version?',
    a: `Use the fasting timer, the autophagy calculator with a suggested schedule, one schedule at a time (up to 7 days), fasting reminders, fasting tips and articles.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'How much does Premium cost?',
    a: `There are monthly and yearly plans. The exact price in your currency is shown on the subscription screen and comes from the App Store or Google Play, so it may vary by country.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'How do I upgrade?',
    a: `Tap any Go Premium / Upgrade button to open the subscription screen, choose monthly or yearly, and confirm with Apple or Google. Premium unlocks straight away.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'Is there a free trial?',
    a: `Some plans include a free trial. If one is available, the subscription screen shows its length (for example "Start 7-day free trial").`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'What happens after my free trial ends?',
    a: `Your paid subscription starts automatically and you are charged by Apple or Google, unless you cancel at least 24 hours before the trial ends. If you cancel in time, you won't be charged and you'll go back to the free version.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'Does my subscription renew automatically?',
    a: `Yes. Subscriptions renew at the end of each month or year unless you cancel at least 24 hours before the period ends.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'How do I cancel?',
    a: `Cancel in your store account. On iPhone: Settings → your name → Subscriptions. On Android: Google Play → Profile → Payments & subscriptions → Subscriptions. Premium stays active until the end of the period you've paid for. Deleting the app or your account does not cancel your subscription. Pausing is available only where Google Play offers it. Apple doesn't offer pausing.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'How do I restore my purchase on a new phone?',
    a: `Sign in to the same App Store or Google Play account, open the subscription screen and tap Restore Purchase.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'How do I get a refund?',
    a: `Payments go to Apple or Google, so refunds are handled by them under their policies. On iPhone: reportaproblem.apple.com. On Android: Google Play → order history → Request a refund. We can't refund store purchases ourselves.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'How do I update my payment method?',
    a: `In your App Store or Google Play account settings.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'Where can I see my subscription status?',
    a: `Your Account shows whether you're Premium. Your renewal date and payment details are in your App Store or Google Play subscriptions.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'Will I lose my data if I cancel?',
    a: `No. Your fasting history and records stay in your account, and you go back to the free version.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'Can I still use the app after cancelling?',
    a: `Yes. You keep the free version: timer, calculator, one schedule at a time, reminders and articles.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'Is there a Christmas offer?',
    a: `Yes. From 18 December 2026 to 1 January 2027 (your local time), the app may show a Christmas offer on Premium. Any discounted price comes straight from the App Store or Google Play and is shown before you buy. If there is no store discount, the app shows the normal price.`,
  },
  {
    category: 'Premium and subscriptions',
    q: 'I bought "Remove Ads". What now?',
    a: `The app no longer shows ads, so everyone gets an ad-free app. Your earlier purchase stays on your account.`,
  },

  // ── Invite friends and achievements ─────────────────────────────
  {
    category: 'Invite friends and achievements',
    q: 'How does Invite Friends work?',
    a: `Open Invite Friends from the side menu to get your personal code and share it. When 5 friends who used your code have each completed their first fast, you get 1 month of Premium free. Every further 5 friends earn another month, and months stack.`,
  },
  {
    category: 'Invite friends and achievements',
    q: 'When can my friend enter my code?',
    a: `Within 7 days of creating their account, and only once. You can't use your own code, or the code of a friend you invited.`,
  },
  {
    category: 'Invite friends and achievements',
    q: 'Can guests invite friends?',
    a: `No. Create a free account first.`,
  },
  {
    category: 'Invite friends and achievements',
    q: 'Can I see who joined with my code?',
    a: `No. You see how many friends joined and how many have completed their first fast, not their names.`,
  },
  {
    category: 'Invite friends and achievements',
    q: 'How do achievements and levels work?',
    a: `You level up by completing fasts on different days. There are 15 levels: Level 1 at 1 fasting day, then 3, 7, 14, 21, 30, 45, 60, 90, 120, 150, 200, 250, 300 and 365 days. Only fasts that reach their end time count, including fasts you log afterwards. Fasts stopped early don't count. You can share your badges.`,
  },

  // ── Account and privacy ─────────────────────────────────────────
  {
    category: 'Account and privacy',
    q: 'I forgot my password.',
    a: `On the sign-in screen, tap Forgot password. We'll email you a code to set a new one. If you signed in with Google or Apple, use that button instead. Your account has no separate password.`,
  },
  {
    category: 'Account and privacy',
    q: 'How do I edit my profile or photo?',
    a: `Open Profile from the side menu. You can add a profile photo from your camera or library.`,
  },
  {
    category: 'Account and privacy',
    q: 'How do I delete my account?',
    a: `Go to Account → Delete Account and confirm. This permanently erases your personal data: name, email, phone number, profile, photos, Sarah chat, insights and notifications. Your fasting, weight and water statistics are kept only in anonymised form that can't be linked back to you. There's an optional, unticked box, "Keep me posted about updates and offers". Only if you tick it do we keep your first name and email to send occasional emails, and you can unsubscribe anytime. Cancel your subscription in the App Store or Google Play first, because deleting your account doesn't cancel it. Using a guest account, or can't open the app? Email support@autophagytools.com.`,
  },
  {
    category: 'Account and privacy',
    q: 'Who made the app?',
    a: `Autophagy FastTrack is made by Digital Legends.`,
  },
  {
    category: 'Account and privacy',
    q: 'What data do you collect, and do you sell it?',
    a: `We store what you enter (profile, fasts, weight, water, goals) so the app works across devices. We don't sell your data. AI features send some data to Google Gemini. We use Meta (Facebook) tools to measure our ads, and on iPhone you can decline tracking. Payments are handled by Apple or Google. See the full Privacy Policy at autophagytools.com/privacy-policy.`,
  },
  {
    category: 'Account and privacy',
    q: 'Does the app have ads?',
    a: `No.`,
  },
  {
    category: 'Account and privacy',
    q: 'Can I get a copy of my data?',
    a: `Yes. Email support@autophagytools.com from your account email.`,
  },
  {
    category: 'Account and privacy',
    q: 'Is there a dark mode?',
    a: `Yes. Use the light/dark switch in the side menu.`,
  },

  // ── Safety ──────────────────────────────────────────────────────
  {
    category: 'Safety',
    q: 'Is autophagy fasting safe for everyone?',
    a: `No. Don't fast without your doctor's OK if you are pregnant or breastfeeding, have diabetes or take insulin or other medication, have or have had an eating disorder, are under 18, are underweight, or have a medical condition. Stop and seek help if you feel faint, dizzy, confused, or have chest pain.`,
  },
  {
    category: 'Safety',
    q: 'Is the app medical advice?',
    a: `No. The app, its articles and Sarah give general information only. Autophagy timelines, BMI and suggestions are estimates. Always follow your doctor's advice.`,
  },
  {
    category: 'Safety',
    q: 'Should I take a break if I feel unwell?',
    a: `Yes. Stop the fast, eat and drink something, and contact a doctor if you don't feel better.`,
  },

  // ── Other ───────────────────────────────────────────────────────
  {
    category: 'Other',
    q: 'How can I connect with other users?',
    a: `Join us on our Facebook Page and Facebook Group, Instagram, TikTok and YouTube. The links are in the side menu of the app and in the footer of this site.`,
  },
  {
    category: 'Other',
    q: 'Does the app include meal or supplement recommendations?',
    a: `The app has nutrition guidance in this FAQ and in the articles, and Sarah can give general tips on breaking a fast and meal timing. There are no meal plans or recipes in the app.`,
  },
  {
    category: 'Other',
    q: 'How do I contact support?',
    a: `Tap Contact Us in the side menu, or email support@autophagytools.com.`,
  },
]
