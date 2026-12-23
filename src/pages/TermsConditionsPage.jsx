import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import JsonLd from '../components/JsonLd'
import { pageMeta } from '../data/pageMeta'
import { termsSchema } from '../data/schema'
import './LegalPage.css'

export default function TermsConditionsPage() {
  return (
    <>
      <PageMeta {...pageMeta.terms} />
      <JsonLd data={termsSchema()} />
      <Header />
      <div className="legal-page">
        <section className="legal-hero">
          <div className="container">
            <h1>Terms &amp; Conditions</h1>
            <p className="legal-updated">Effective: December 23, 2026</p>
          </div>
        </section>

        <section className="container">
          <div className="legal-content">
            <p>These Terms are the agreement between you and us for using the Autophagy FastTrack app and website (the &ldquo;Service&rdquo;). By creating an account, continuing as a guest, or buying a subscription, you agree to these Terms and to our <Link to="/privacy-policy">Privacy Policy</Link>. If you don&apos;t agree, please don&apos;t use the Service.</p>

            <h2>1. Health and safety: please read this first</h2>
            <p><strong>Autophagy FastTrack is a fasting tracker and education tool. It is not a medical service and it does not give medical advice.</strong> Nothing in the app, on the website, in our articles, or from Sarah (our AI coach) is a diagnosis, treatment or substitute for advice from a doctor or other qualified health professional. Using the Service does not create a doctor&ndash;patient relationship.</p>
            <p><strong>Fasting is not for everyone.</strong> Do not use the Service, or talk to your doctor before you start, if any of these apply to you:</p>
            <ul>
              <li>you are <strong>pregnant, trying to become pregnant, or breastfeeding</strong>;</li>
              <li>you have <strong>diabetes</strong> or blood-sugar problems, or take <strong>insulin, metformin, GLP-1 medicines</strong> (such as semaglutide) or any other <strong>medication</strong>, especially medication that must be taken with food;</li>
              <li>you have, or have had, an <strong>eating disorder</strong> (such as anorexia, bulimia or binge eating);</li>
              <li>you are <strong>under 18</strong>;</li>
              <li>you are underweight, frail or elderly, or recovering from illness or surgery;</li>
              <li>you have heart, kidney, liver or other medical conditions, or low blood pressure.</li>
            </ul>
            <p><strong>Stop fasting and seek medical help</strong> if you feel faint or dizzy, pass out, have chest pain or palpitations, become confused, or feel seriously unwell. In an emergency, call your local emergency number.</p>
            <p><strong>About the numbers in the app.</strong> Autophagy stages, timelines, &ldquo;when autophagy starts&rdquo;, BMI, calorie or weight estimates, suggested schedules and achievement levels are <strong>general estimates</strong> based on published research and the details you enter. They are not measurements of what is happening in your body. Results vary from person to person and <strong>we do not guarantee any result</strong>.</p>
            <p><strong>About Sarah, the AI coach.</strong> Sarah is an <strong>artificial intelligence (AI)</strong>, not a person and not a doctor. Her replies are generated automatically by Google&apos;s Gemini model and <strong>can be wrong, incomplete or out of date</strong>. She is designed to:</p>
            <ul>
              <li>never recommend a fast longer than 72 hours;</li>
              <li>keep suggested daily schedules between 12 and 23 fasting hours;</li>
              <li>refer you to your doctor if you mention pregnancy, diabetes, medication, being under 18, an eating disorder, fainting or chest pain.</li>
            </ul>
            <p>Do not rely on her for medical decisions. Use your own judgement and follow your doctor&apos;s advice over anything an AI says.</p>
            <p>You use the Service at your own risk and you are responsible for your own health decisions.</p>

            <h2>2. Who can use the Service</h2>
            <p>You must be <strong>at least 18 years old</strong> and able to enter into a binding contract. The Service is for personal, non-commercial use.</p>

            <h2>3. Your account</h2>
            <ul>
              <li>You can create an account with your email and a password, sign in with Google or Apple, or continue as a <strong>guest</strong>. Some features, such as invite codes, need a full account.</li>
              <li>Give accurate information and keep your password safe. You are responsible for activity on your account.</li>
              <li>Tell us at <a href="mailto:support@autophagytools.com">support@autophagytools.com</a> if you think someone else has used your account.</li>
              <li>You can <strong>delete your account at any time</strong> in the app (Account &rarr; Delete Account). What happens to your data is explained in the Privacy Policy. <strong>Deleting your account or uninstalling the app does not cancel a subscription.</strong> Cancel it in the App Store or Google Play.</li>
            </ul>

            <h2>4. Free features and Premium</h2>
            <p>The free version includes the fasting timer, the autophagy calculator with a suggested schedule, limited scheduling (one schedule at a time, up to 7 days), reminders, fasting tips and articles.</p>
            <p><strong>Premium</strong> adds, among other things:</p>
            <ul>
              <li>unlimited scheduling;</li>
              <li>AI fasting insights;</li>
              <li>full fasting history and weekly, monthly and yearly metrics;</li>
              <li>&ldquo;Fast Later&rdquo; rescheduling;</li>
              <li><strong>Sarah, the AI fasting coach</strong>.</li>
            </ul>
            <p>Features may change over time. We may add, change or remove features, but we won&apos;t take away a core Premium feature you have paid for during your current paid period without offering a fair remedy.</p>

            <h2>5. Subscriptions, free trials and payments</h2>
            <ul>
              <li><strong>Plans.</strong> Premium is offered as a <strong>monthly</strong> or <strong>yearly</strong> subscription. The price, currency and any free trial are shown on the subscription screen before you buy. They come from the App Store or Google Play and may vary by country.</li>
              <li><strong>Who you pay.</strong> All payments are processed by <strong>Apple (App Store)</strong> or <strong>Google (Google Play)</strong> using your store account. We never receive your card details. Apple&apos;s or Google&apos;s terms also apply to your purchase.</li>
              <li><strong>Auto-renewal.</strong> Your subscription <strong>renews automatically</strong> at the end of each period, at the then-current price, and your store account is charged <strong>unless you cancel at least 24 hours before the end of the current period</strong>.</li>
              <li><strong>Free trials.</strong> If your plan includes a free trial, you won&apos;t be charged during the trial. <strong>When the trial ends, your paid subscription starts automatically and you are charged</strong>, unless you cancel at least 24 hours before the trial ends. If you cancel during a trial, any unused part of the trial may be forfeited, depending on the store.</li>
              <li><strong>Cancelling.</strong> Cancel in your store account. On iPhone: Settings &rarr; your name &rarr; Subscriptions. On Android: Google Play &rarr; Profile &rarr; Payments &amp; subscriptions &rarr; Subscriptions. Premium stays active until the end of the period you have paid for. Deleting the app does not cancel.</li>
              <li><strong>Price changes.</strong> If the price changes, Apple or Google will notify you as their rules require, and you can cancel before the new price applies.</li>
              <li><strong>Refunds.</strong> Refunds are handled by <strong>Apple or Google under their refund policies</strong>. We cannot issue refunds for store purchases ourselves. Request one through Apple (reportaproblem.apple.com) or Google Play (your order history). This does not affect any rights you have under the law where you live. For example, consumers in the EU/UK may have a 14-day right of withdrawal, which, for digital content, can end once you start using it with your agreement.</li>
              <li><strong>Restore purchases.</strong> If you reinstall the app or change phones, tap <strong>Restore Purchase</strong> on the subscription screen, signed in to the same store account.</li>
              <li><strong>Seasonal offers.</strong> We sometimes run limited-time offers, such as the <strong>Christmas offer, which runs from 18 December 2026 to 1 January 2027</strong> (your device&apos;s local time). Offer prices come from the store and are shown before you buy. When an offer ends, its price is no longer available to new buyers. Whether a discounted price continues at renewal depends on the offer as shown in the store at purchase.</li>
              <li><strong>Taxes.</strong> Prices include any taxes the store collects.</li>
              <li><strong>Remove Ads.</strong> The app no longer shows ads. If you bought the earlier one-time &ldquo;Remove Ads&rdquo; purchase, you keep it, but it no longer changes anything.</li>
            </ul>

            <h2>6. Invite friends</h2>
            <ul>
              <li>Users with a full account get a personal invite code.</li>
              <li>A friend can enter your code <strong>within 7 days of creating their account</strong>. Each account can redeem only one code. You can&apos;t use your own code, or the code of someone you invited.</li>
              <li>When <strong>5 friends</strong> who used your code have each <strong>completed their first fast</strong>, you get <strong>1 month of Premium</strong>. Each further 5 friends earn another month, and months stack.</li>
              <li>Guest accounts can&apos;t give or use codes.</li>
              <li>Invite rewards have no cash value and can&apos;t be transferred. We may cancel rewards gained by fraud or abuse, for example fake or duplicate accounts, and may change or end the programme for the future. Rewards you have already earned will be honoured.</li>
            </ul>

            <h2>7. Achievements</h2>
            <p>Levels are based on the number of different days on which you completed a fast. Fasts you stop early are not counted. Fasts you add with &ldquo;Log previous fast&rdquo; are. Achievements are for motivation only and have no cash value.</p>

            <h2>8. Acceptable use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>misuse the Service, break the law, or harm other people;</li>
              <li>try to get around Premium, the invite programme or usage limits;</li>
              <li>reverse-engineer, scrape or overload the Service, or try to break its security;</li>
              <li>send Sarah content intended to make her behave harmfully, or use her for anything other than fasting and healthy-habit coaching;</li>
              <li>upload content (such as a profile photo) that is unlawful, offensive, or not yours to share.</li>
            </ul>
            <p>We may suspend or close accounts that break these Terms, and we will tell you why unless the law or safety prevents it.</p>

            <h2>9. Your content</h2>
            <p>You own the information and photos you add. You give us permission to store and process them only to provide the Service to you, as described in the Privacy Policy. When you share a progress image, you choose who sees it.</p>

            <h2>10. Our content</h2>
            <p>The app, its design, articles, calculator and artwork belong to us or our licensors. We give you a personal, non-exclusive, non-transferable licence to use the app for your own non-commercial purposes while you follow these Terms.</p>

            <h2>11. Availability</h2>
            <p>We work to keep the Service running, but we can&apos;t promise it will always be available or error-free. Timers and reminders depend on your device, its settings and battery optimisation, so a notification may sometimes be late or missed.</p>

            <h2>12. Disclaimers</h2>
            <p>To the extent the law allows, the Service is provided <strong>&ldquo;as is&rdquo; and &ldquo;as available&rdquo;</strong>, without warranties of any kind, including fitness for a particular purpose. In particular, we make no promise about health, weight-loss or autophagy outcomes.</p>

            <h2>13. Limitation of liability</h2>
            <p>To the extent the law allows, we are not liable for indirect, incidental, special or consequential losses, or for health outcomes resulting from your fasting decisions. Our total liability for any claim is limited to the amount you paid for the Service in the 12 months before the claim. Nothing in these Terms limits liability that can&apos;t be limited by law, such as for death or personal injury caused by negligence, or for fraud. Nothing here affects your statutory rights as a consumer.</p>

            <h2>14. Ending these Terms</h2>
            <p>You can stop using the Service and delete your account at any time. Cancel any subscription in your store account. We may end or suspend your access if you seriously or repeatedly break these Terms, or if we stop offering the Service. If we discontinue the Service, we will give reasonable notice where we can.</p>

            <h2>15. Changes to these Terms</h2>
            <p>We may update these Terms. We will show the new effective date and, for significant changes, tell you in the app or by email before they apply. If you keep using the Service after that, the new Terms apply. If you don&apos;t agree, you can delete your account and cancel your subscription.</p>

            <h2>16. Governing law and disputes</h2>
            <p>These Terms are governed by the laws of New York, USA, without regard to conflict-of-law rules. Disputes will be handled by the courts of New York. If you are a consumer in the EU or UK, you also keep the protection of the mandatory laws of the country where you live and can bring a claim there. Before starting a formal dispute, please email us so we can try to fix the problem.</p>

            <h2>17. Apple-specific terms</h2>
            <p>If you downloaded the app from the Apple App Store:</p>
            <ul>
              <li>these Terms are between you and us, not Apple, and Apple is not responsible for the app or its content;</li>
              <li>Apple has no obligation to provide support or maintenance;</li>
              <li>if the app fails to meet any warranty, you may notify Apple for a refund of the purchase price (if any), and Apple has no other warranty obligation;</li>
              <li>Apple is not responsible for any claims relating to the app, including product liability, legal compliance or intellectual-property claims;</li>
              <li>Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them.</li>
            </ul>

            <h2>18. General</h2>
            <p>If any part of these Terms is found unenforceable, the rest stays in effect. Not enforcing a right is not a waiver. You may not transfer these Terms. We may transfer them as part of a reorganisation or sale of the business. These Terms, together with the Privacy Policy, are the whole agreement between us. The contract language is English.</p>

            <h2>19. Contact</h2>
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
