import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import JsonLd from '../components/JsonLd'
import { pageMeta } from '../data/pageMeta'
import { privacySchema } from '../data/schema'
import './LegalPage.css'

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta {...pageMeta.privacy} />
      <JsonLd data={privacySchema()} />
      <Header />
      <div className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Privacy Policy</h1>
            <p className="legal-updated">Effective: December 23, 2026</p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <p>This policy explains what information Autophagy FastTrack collects, why, who we share it with, how long we keep it, and how you can see, change or delete it. It covers the Autophagy FastTrack: Fasting Tracker mobile app (iOS and Android, version 4.6.0) and the website autophagytools.com. We have written it in plain English. If anything is unclear, email us at <a href="mailto:support@autophagytools.com">support@autophagytools.com</a>.</p>

            <h2>1. The short version</h2>
            <ul>
              <li>We collect what you enter in the app (your profile, fasts, weight, water, goals) so the app can work and sync across your devices.</li>
              <li>We <strong>do not sell</strong> your personal information.</li>
              <li><strong>Sarah, the AI fasting coach</strong>, and our AI insights and tips are powered by <strong>Google Gemini</strong>. When you use them, some of your fasting and body data is sent to Google to generate the answer (details in section 5).</li>
              <li>We use <strong>Meta (Facebook)</strong> tools to measure our advertising. On iPhone you can say no through Apple&apos;s &ldquo;Ask App Not to Track&rdquo; prompt (see section 6 for what still happens when you say no).</li>
              <li><strong>Payments are handled by Apple or Google.</strong> We never see your card details.</li>
              <li>The app has <strong>no ads</strong> and no advertising SDK.</li>
              <li>You can <strong>delete your account inside the app</strong> (Account &rarr; Delete Account). Your personal data is erased. The fasting statistics we keep are anonymised so they can&apos;t be linked back to you.</li>
            </ul>

            <h2>2. Information we collect</h2>
            <h3>2.1 Information you give us</h3>
            <div className="legal-table-wrap">
              <table>
                <thead>
                  <tr><th>What</th><th>When</th><th>Why</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Name, email address, password</strong></td><td>When you create an account. Your password is stored only in hashed (scrambled) form.</td><td>To create and secure your account and sign you in.</td></tr><tr><td><strong>Phone number</strong></td><td>Requested when you register with email.</td><td>Stored with your account.</td></tr><tr><td><strong>Sign in with Google / Sign in with Apple</strong></td><td>Only if you choose them.</td><td>Google or Apple confirms who you are and shares your name and email address (or Apple&apos;s private relay address) with us.</td></tr><tr><td><strong>Profile and onboarding answers</strong>: age, gender, height, weight, starting weight, goal weight, activity level, preferred fasting length, whether you have fasted before, your main goals</td><td>During onboarding, in the fasting calculator and in your account.</td><td>To calculate your autophagy timeline and BMI, suggest a schedule, and personalise the app.</td></tr><tr><td><strong>Fasting schedules and history</strong>: the plans you create, start and end times, fasts you log after the fact (&ldquo;Log previous fast&rdquo;)</td><td>When you use the timer, the calculator and My Schedule.</td><td>To run your timer, reminders, history, insights and achievements.</td></tr><tr><td><strong>Why you stopped a fast</strong>: for example &ldquo;Completed&rdquo;, &ldquo;Not Completed&rdquo;, &ldquo;Menstruation&rdquo;, &ldquo;Missed Due To Travel&rdquo;, &ldquo;Missed Due To Health Issues&rdquo;, &ldquo;Missed Due To Pregnancy&rdquo;</td><td>Only if you pick a reason when you stop a fast.</td><td>To give you better insights and coaching. This can be health information, so only choose a reason you are comfortable sharing.</td></tr><tr><td><strong>Weight records, water intake and daily water goal, BMI</strong></td><td>When you log them.</td><td>To show your progress, BMI and hydration.</td></tr><tr><td><strong>Coach goal and chat messages with Sarah</strong> (Premium)</td><td>When you set a goal or chat with Sarah.</td><td>To give you coaching replies, check-ins and weekly summaries.</td></tr><tr><td><strong>Profile photo</strong></td><td>Only if you add one, from your camera or photo library.</td><td>To show it in your account.</td></tr><tr><td><strong>Progress images you share</strong></td><td>Only when you choose to share a progress image. The image is uploaded to our server so it can be shared by link.</td><td>To let you share your progress.</td></tr><tr><td><strong>Invite code</strong></td><td>If you enter a friend&apos;s code, or share your own.</td><td>To run the invite-friends reward (section 8).</td></tr><tr><td><strong>&ldquo;Keep me posted&rdquo; choice</strong></td><td>Only if you tick the box when deleting your account.</td><td>To keep your first name and email for occasional update and offer emails (section 9).</td></tr><tr><td><strong>Support emails</strong></td><td>When you write to us.</td><td>To answer you.</td></tr>
                </tbody>
              </table>
            </div>
            <h3>2.2 Information collected automatically</h3>
            <div className="legal-table-wrap">
              <table>
                <thead>
                  <tr><th>What</th><th>Why</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Time zone</strong> of your device</td><td>So your fasts, reminders and streaks use your local time.</td></tr><tr><td><strong>Push notification token</strong> (Firebase Cloud Messaging)</td><td>To deliver notifications to your device.</td></tr><tr><td><strong>Subscription status and purchase records</strong> (product, price, currency, date, store transaction ID, trial or paid)</td><td>To unlock Premium and keep a record of purchases. These come from Apple or Google through RevenueCat.</td></tr><tr><td><strong>Advertising and app-event data via the Meta (Facebook) SDK</strong>: app installs, app opens, screens viewed, purchases, and on Android your device&apos;s advertising ID. On iPhone, your advertising identifier only if you allow tracking.</td><td>To measure how well our advertising works (section 6).</td></tr><tr><td><strong>IP address and device/browser information</strong></td><td>Received by our server and our service providers whenever the app connects to them. Also sent to Meta with checkout and purchase events (section 6).</td></tr><tr><td><strong>App update checks</strong></td><td>The app checks Expo&apos;s update service for new versions, which receives your device&apos;s IP address and app version.</td></tr>
                </tbody>
              </table>
            </div>
            <p>We do <strong>not</strong> use Firebase Analytics, Crashlytics, Sentry or any other analytics or crash-reporting SDK in the app. We do <strong>not</strong> collect your precise location, contacts or microphone.</p>
            <h3>2.3 Permissions the app asks for</h3>
            <ul>
              <li><strong>Notifications</strong>: fasting start and end reminders and (Premium) Sarah&apos;s check-ins. You can turn these off in your phone&apos;s settings.</li>
              <li><strong>Calendar</strong>: only if you choose to add your planned fasts to your calendar. The events are written to the calendar on your device, and we don&apos;t read your other events.</li>
              <li><strong>Camera / photo library</strong>: only to take or choose a profile photo, or to save or share a progress image.</li>
              <li><strong>Tracking (iPhone only)</strong>: Apple&apos;s App Tracking Transparency prompt, used for Meta ad measurement (section 6).</li>
            </ul>

            <h2>3. How we use your information</h2>
            <ul>
              <li>To provide the app: account, timer, calculator, schedules, reminders, history, weight, BMI, water, achievements, invite rewards and Premium features.</li>
              <li>To personalise it: suggested schedules, AI insights and tips, and Sarah&apos;s coaching.</li>
              <li>To process subscriptions and restore purchases.</li>
              <li>To send account emails, such as verification codes and password-reset codes.</li>
              <li>To measure our advertising (Meta).</li>
              <li>To keep the service secure and prevent abuse and fraud. For example, we limit how many messages can be sent to Sarah per day.</li>
              <li>To produce anonymised statistics about how people fast.</li>
              <li>To comply with the law.</li>
            </ul>
            <p>Where the law (for example the EU/UK GDPR) requires a legal basis, we rely on:</p>
            <ul>
              <li><strong>contract</strong> (to provide the app you signed up for);</li>
              <li><strong>consent</strong> (tracking on iPhone, health-related details you choose to give us, &ldquo;Keep me posted&rdquo; emails; you can withdraw consent at any time);</li>
              <li><strong>legitimate interests</strong> (security, improving the app, measuring our ads);</li>
              <li><strong>legal obligation</strong>.</li>
            </ul>

            <h2>4. Who we share it with</h2>
            <p>We do not sell your personal information. We share it only with the service providers below, each for the purpose stated:</p>
            <div className="legal-table-wrap">
              <table>
                <thead>
                  <tr><th>Service</th><th>What it receives</th><th>Why</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Render</strong> (render.com): our server host</td><td>Everything stored in your account (section 2)</td><td>To run our backend and database.</td></tr><tr><td><strong>Google Firebase Cloud Messaging</strong></td><td>Your device&apos;s push token and app-instance identifier</td><td>To deliver notifications.</td></tr><tr><td><strong>Google Sign-In / Sign in with Apple</strong></td><td>Only if you use them: the sign-in exchange</td><td>To sign you in.</td></tr><tr><td><strong>Google (Gmail API)</strong></td><td>Your email address and the email content</td><td>To send verification and password-reset codes.</td></tr><tr><td><strong>Google Gemini API</strong></td><td>The data listed in section 5</td><td>AI insights, AI tips and Sarah&apos;s replies.</td></tr><tr><td><strong>RevenueCat</strong></td><td>An app user ID (a random ID we create, not your email) and your purchase and subscription status from Apple or Google</td><td>To manage subscriptions and Premium access.</td></tr><tr><td><strong>Apple App Store / Google Play</strong></td><td>Your purchase (they handle payment)</td><td>Billing, free trials, renewals, refunds.</td></tr><tr><td><strong>Meta Platforms</strong> (Facebook SDK and Conversions API)</td><td>See section 6</td><td>Advertising measurement.</td></tr><tr><td><strong>Slack</strong> (our internal team chat)</td><td>Your email address and the product you bought or started a trial for</td><td>So our team is notified of new purchases and trials.</td></tr><tr><td><strong>Expo</strong> (EAS Update)</td><td>IP address and app version when the app checks for updates</td><td>To deliver app updates.</td></tr>
                </tbody>
              </table>
            </div>
            <p>We may also disclose information if the law requires it, to protect rights and safety, or as part of a merger or sale of the business (we would tell you first).</p>

            <h2>5. AI features (Google Gemini)</h2>
            <p>Our AI features use Google&apos;s <strong>Gemini 2.5 Flash</strong> model through the Gemini API. Our server sends the following to Google when you use each feature:</p>
            <ul>
              <li><strong>AI tips in the fasting calculator:</strong> the details you enter (fasting hours, weight, height, age, gender, activity level and fasting experience) and the calculated result.</li>
              <li><strong>AI fasting insights (Premium):</strong> your fasting schedules and fasting history.</li>
              <li><strong>Sarah, the AI fasting coach (Premium):</strong> your first name, your time zone and local time, your profile (age, gender, height, weight, starting and goal weight, BMI, activity level, preferred fasting length, whether you have fasted before, main goals), your coach goal and notes, your latest calculator result, your recent schedules, streak and completed fasts, your recent reasons for stopping fasts, your last 8 weight entries, and your recent chat messages (up to 20) plus the new one.</li>
            </ul>
            <p>We do <strong>not</strong> send your email address, phone number or password to Gemini.</p>
            <p><strong>Please don&apos;t type anything into Sarah that you don&apos;t want processed this way.</strong> Google processes this data under its Gemini API terms.</p>
            <p>Sarah is an AI. She can be wrong. She is not a doctor and her replies are not medical advice (see our <Link to="/terms-and-conditions">Terms and Conditions</Link>, &ldquo;Health and safety&rdquo;).</p>

            <h2>6. Advertising measurement (Meta / Facebook)</h2>
            <p>The app has <strong>no ads</strong>. We do advertise the app on Facebook and Instagram, and we use Meta&apos;s tools to see whether those ads work:</p>
            <ul>
              <li><strong>Meta SDK in the app.</strong> On iPhone, the app shows Apple&apos;s tracking prompt. If you allow it, the app logs events such as app launch and screens viewed to Meta, together with your advertising identifier. If you choose &ldquo;Ask App Not to Track&rdquo;, the app does not log these custom events and does not share your advertising identifier. The Meta SDK is still started when the app opens, with automatic event logging turned on. Meta&apos;s SDK may therefore send limited app-install and app-open events without your advertising identifier. On Android, the SDK logs app events and can read your device&apos;s advertising ID. You can reset or delete that ID in Android Settings &rarr; Google &rarr; Ads.</li>
              <li><strong>Meta Conversions API (from our server).</strong> When you start a checkout or buy a subscription, our server sends Meta a <strong>hashed (SHA-256) copy of your email address</strong>, your <strong>IP address</strong>, your <strong>device user-agent</strong>, and the purchase value, currency and product.</li>
            </ul>
            <p>Under some US state laws (for example California&apos;s), this kind of ad measurement may count as &ldquo;sharing&rdquo; personal information for cross-context behavioural advertising. You can ask us to stop at any time by emailing <a href="mailto:support@autophagytools.com">support@autophagytools.com</a> with the subject &ldquo;Do not share&rdquo;.</p>
            <p>On our <strong>website</strong>, we use Google Analytics 4 and the Meta Pixel to measure how the site is used and how our ads perform. You can limit this through your browser settings or by blocking trackers.</p>

            <h2>7. Subscriptions and payments</h2>
            <p>Premium is sold as monthly or yearly auto-renewing subscriptions through the <strong>App Store</strong> or <strong>Google Play</strong>, sometimes with a store free trial or a seasonal offer. Apple or Google take your payment. We receive only the purchase details listed in section 2.2, through RevenueCat. Apple, Google and RevenueCat keep their own records under their own privacy policies.</p>

            <h2>8. Invite friends</h2>
            <p>If you have a full (non-guest) account, you get an invite code made from the first part of your first name (or email) plus some digits, for example &ldquo;JOHN4821&rdquo;. Friends who join with your code are linked to your account. We show you <strong>how many</strong> friends have joined and finished a first fast, <strong>not who they are</strong>. Every 5 friends who finish their first fast give you 1 month of Premium.</p>

            <h2>9. Emails</h2>
            <p>We send account emails, such as verification and password-reset codes. We don&apos;t send marketing emails to active users through the app.</p>
            <p>When you delete your account, there is an <strong>unticked</strong> &ldquo;Keep me posted about updates and offers&rdquo; box. Only if you tick it do we keep your <strong>first name and email</strong> (with the date and wording of your consent) to send occasional update and offer emails. Every such email will include an unsubscribe link. You can also unsubscribe by emailing <a href="mailto:support@autophagytools.com">support@autophagytools.com</a>.</p>

            <h2>10. How long we keep your data</h2>
            <ul>
              <li><strong>Account and app data:</strong> for as long as your account exists.</li>
              <li><strong>Sarah chat messages, AI insights, notifications list, profile photo, shared progress images:</strong> until you delete your account.</li>
              <li><strong>After account deletion:</strong> your personal data is deleted. Fasting, weight, water, stop-reason and coach-goal statistics, and purchase records (product, price, date, with the store transaction ID removed), are kept <strong>anonymised</strong> under a random ID that is stored nowhere else.</li>
              <li><strong>&ldquo;Keep me posted&rdquo; list:</strong> until you unsubscribe.</li>
              <li><strong>Guest accounts:</strong> kept until the account is deleted. The in-app delete button is shown to registered accounts, so if you use a guest account, email us and we will delete it.</li>
            </ul>

            <h2>11. Deleting your account</h2>
            <p><strong>In the app:</strong> Account &rarr; <strong>Delete Account</strong> &rarr; confirm. In one step this:</p>
            <ol>
              <li>deletes your name, email, password, phone number, profile, photos, push token, Sarah chat, AI insights, notifications and invite rewards;</li>
              <li>anonymises the statistics described in section 10;</li>
              <li>saves your first name and email only if you ticked &ldquo;Keep me posted&rdquo;.</li>
            </ol>
            <p>Uninstalling the app does <strong>not</strong> delete your account. Deleting your account does <strong>not</strong> cancel a subscription. Cancel it in your App Store or Google Play settings first.</p>
            <p><strong>Without the app:</strong> email <a href="mailto:support@autophagytools.com">support@autophagytools.com</a> from the address on your account and ask us to delete it.</p>

            <h2>12. Your rights</h2>
            <p>Depending on where you live (for example the EU, UK, California and other US states), you may have the right to:</p>
            <ul>
              <li>access a copy of your data;</li>
              <li>correct it;</li>
              <li>delete it;</li>
              <li>get it in a portable format;</li>
              <li>object to or restrict some processing;</li>
              <li>withdraw consent;</li>
              <li>opt out of &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; (we do not sell; see section 6 for sharing);</li>
              <li>not be treated differently for using these rights.</li>
            </ul>
            <p>To use any of these, email <strong><a href="mailto:support@autophagytools.com">support@autophagytools.com</a></strong>. We may need to confirm it&apos;s you, usually by replying from your account email. We respond within the time the law requires (for example, one month under the GDPR). If you are in the EU or UK, you can also complain to your local data-protection authority.</p>

            <h2>13. Children</h2>
            <p>Autophagy FastTrack is for adults <strong>18 and over</strong>. It is not directed at children, and we do not knowingly collect personal information from anyone under 18. If you believe a child has given us personal information, email us and we will delete it.</p>

            <h2>14. Security</h2>
            <p>Passwords are hashed. Data travels over encrypted connections (HTTPS). Sign-in tokens are stored in your device&apos;s secure storage. No system is perfectly secure, so we cannot guarantee absolute security.</p>

            <h2>15. International transfers</h2>
            <p>Our service providers may process your data in the United States and other countries. Where the law requires it, we rely on appropriate safeguards such as the European Commission&apos;s Standard Contractual Clauses.</p>

            <h2>16. Changes to this policy</h2>
            <p>We will update this page and the effective date when anything changes. If a change is significant, we will tell you in the app or by email before it takes effect.</p>

            <h2>17. Contact</h2>
            <p>
              <strong>Autophagy FastTrack</strong>
              <br />
              Email: <a href="mailto:support@autophagytools.com">support@autophagytools.com</a>
            </p>

            <Link to="/" className="legal-back">
              ← Back to homepage
            </Link>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}
