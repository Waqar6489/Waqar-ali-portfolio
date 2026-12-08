import { LegalPage } from "@/components/layout/LegalPage";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({ title: "Privacy Policy", path: "/privacy-policy",
  description: "How this website collects, uses and protects information submitted through the contact form." });

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="3 December 2026">
      <p>This website is the personal portfolio of Waqar Ali. This policy explains what information is collected when you use it and how it is handled. It describes the website as it currently works.</p>
      <section><h2>Information I collect</h2>
        <p>The only personal information collected is what you choose to send through the contact form:</p>
        <ul><li>Full name and email address</li><li>Company name and budget range (optional)</li><li>Project type and your message</li><li>Your confirmation that you accept this policy</li></ul>
        <p>To limit spam, the site may process a salted, one-way hash of your IP address for rate limiting. The raw IP address is not stored with your message.</p></section>
      <section><h2>How I use it</h2><p>Your details are used only to read and reply to your enquiry and to keep a record of it. They are not sold or used for advertising.</p></section>
      <section><h2>Where data is stored and who processes it</h2>
        <ul><li><strong>Supabase</strong> stores contact submissions in a database.</li><li><strong>Resend</strong> delivers the email notification to me and, where enabled, a confirmation to you.</li><li><strong>Vercel</strong> hosts the website and may process standard server logs.</li></ul>
        <p>These providers process data on my behalf under their own terms and privacy policies, and may do so in countries other than your own.</p></section>
      <section><h2>Cookies and analytics</h2><p>The public website does not use advertising or tracking cookies and, at the time of writing, no analytics service. Essential cookies are used only for the private administrator sign-in. If analytics are added later, this policy will be updated first.</p></section>
      <section><h2>Retention</h2><p>Messages are kept for as long as needed to handle your enquiry and for reasonable record-keeping, then archived or deleted.</p></section>
      <section><h2>Your choices</h2><p>You may ask to access, correct or delete the information you sent by contacting me{siteConfig.email ? <> at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></> : " through the contact form"}. I will respond within a reasonable time and in line with the laws that apply.</p></section>
      <section><h2>Changes</h2><p>This policy may be updated as the website changes. The date above shows the latest revision.</p></section>
    </LegalPage>
  );
}
