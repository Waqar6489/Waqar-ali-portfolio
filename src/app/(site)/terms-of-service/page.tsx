import { LegalPage } from "@/components/layout/LegalPage";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({ title: "Terms of Service", path: "/terms-of-service",
  description: "Terms for using the Waqar Ali portfolio website." });

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="3 December 2026">
      <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>
      <section><h2>Website use</h2><p>The site is provided to share my professional work and to let you contact me. Please do not misuse it, attempt to gain unauthorised access, or send unlawful or harmful content through the contact form.</p></section>
      <section><h2>Intellectual property</h2><p>Unless stated otherwise, the design, text, code and images on this site belong to Waqar Ali or are used with permission. Third-party names, logos and project materials belong to their respective owners. Please do not copy or reuse content without permission.</p></section>
      <section><h2>Content and accuracy</h2><p>I aim to keep information accurate and current, but the content is provided for general information and may change. Showing a project does not imply endorsement by any client or company.</p></section>
      <section><h2>External links</h2><p>The site links to third-party websites. I do not control them and am not responsible for their content or practices.</p></section>
      <section><h2>Services and agreements</h2><p>Nothing on this site is a binding offer. Any work is subject to a separate written agreement covering scope, timeline and fees.</p></section>
      <section><h2>Limitation of liability</h2><p>To the extent permitted by law, the site is provided &quot;as is&quot; and I am not liable for losses arising from its use or from reliance on its content.</p></section>
      <section><h2>Changes</h2><p>These terms may be updated from time to time. Continued use after a change means you accept the updated terms.</p></section>
      <section><h2>Contact</h2><p>Questions about these terms: {siteConfig.email ? <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> : "please use the contact form"}.</p></section>
    </LegalPage>
  );
}
