import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  const h = "display mt-12 text-3xl text-onyx";
  return (
    <article className="mx-auto max-w-3xl px-5 pt-36 pb-28 md:pt-44">
      <p className="eyebrow text-champagne-deep">Legal</p>
      <h1 className="display mt-5 text-6xl md:text-7xl">Privacy Policy</h1>
      <p className="mt-6 text-sm text-onyx/50">Last updated: December 2026</p>
      <div className="mt-8 space-y-5 leading-relaxed text-onyx/75">
        <p>This policy explains what information this website collects and how it is used.</p>
        <h2 className={h}>Information you provide</h2>
        <p>When you send a business inquiry, we collect the details you enter — your name, company, business email, website, collaboration type, budget, timeline, campaign details and any attachment. This information is used only to review and respond to your inquiry and is not sold.</p>
        <h2 className={h}>Analytics</h2>
        <p>This site may use privacy-conscious analytics (such as Google Analytics with IP anonymization) to understand which pages are visited. We also record anonymous clicks on shopping links to see which recommendations are useful.</p>
        <h2 className={h}>Affiliate and outbound links</h2>
        <p>When you follow a shopping link, you leave this site. The retailer or affiliate network may use cookies to credit a purchase. Their privacy policies apply on their websites.</p>
        <h2 className={h}>Service providers</h2>
        <p>The site is hosted on Vercel, and inquiry emails may be delivered through an email provider. These providers process data only to deliver their service.</p>
        <h2 className={h}>Retention and your rights</h2>
        <p>Inquiries are kept only as long as needed to manage a potential collaboration. You can ask for your information to be accessed, corrected or deleted by sending a request through the contact form.</p>
        <h2 className={h}>Children</h2>
        <p>This site is not directed to children under 13, and we do not knowingly collect their information.</p>
        <h2 className={h}>Changes</h2>
        <p>This policy may be updated from time to time. The date above shows the latest version.</p>
      </div>
    </article>
  );
}
