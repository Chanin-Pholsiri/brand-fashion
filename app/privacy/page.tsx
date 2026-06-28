import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Brand Fashion",
  description: "How Brand Fashion collects and uses your personal data.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-14">
          <div className="flex items-center gap-2 text-[10px] text-muted tracking-[0.2em] uppercase mb-10">
            <Link href="/" className="hover:text-ink transition-colors">Home</Link>
            <span>/</span>
            <span className="text-ink">Privacy Policy</span>
          </div>
          <h1 className="font-display font-light text-ink tracking-wide" style={{ fontSize: "clamp(40px, 7vw, 80px)", lineHeight: 0.95 }}>
            Privacy Policy
          </h1>
          <p className="text-[11px] text-muted mt-4">Last updated: June 2025</p>
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="max-w-2xl space-y-12 text-[14px] text-ink-light leading-relaxed">
          {[
            {
              title: "Information We Collect",
              body: "We collect information you provide directly to us, such as your name, email address, postal address, and payment information when you place an order. We also collect information automatically, such as your IP address, browser type, and browsing behaviour on our website."
            },
            {
              title: "How We Use Your Information",
              body: "We use your information to process your orders, send order confirmations and shipping updates, respond to your inquiries, send marketing communications (only with your consent), and improve our products and website experience."
            },
            {
              title: "Sharing of Information",
              body: "We do not sell your personal data. We share your information only with trusted third-party service providers who assist us in operating our website and fulfilling orders, and only to the extent necessary for those purposes. These partners are required to maintain the confidentiality of your data."
            },
            {
              title: "Cookies",
              body: "We use cookies to improve your browsing experience, remember your preferences, and analyse website traffic. You can control cookie settings through your browser. Disabling cookies may affect certain features of our website."
            },
            {
              title: "Your Rights",
              body: "Under Thai PDPA (Personal Data Protection Act) and applicable law, you have the right to access, correct, delete, or restrict the processing of your personal data. You may also withdraw consent for marketing communications at any time by clicking the unsubscribe link in any email."
            },
            {
              title: "Data Retention",
              body: "We retain your personal data for as long as necessary to fulfil the purposes for which it was collected, including any legal, accounting, or reporting requirements. Order records are typically retained for 5 years."
            },
            {
              title: "Contact",
              body: "If you have any questions about this Privacy Policy or how we handle your personal data, please contact us at hello@brandfashion.co.th."
            },
          ].map((section) => (
            <div key={section.title} className="border-t border-border pt-8">
              <h2 className="font-display font-light text-xl md:text-2xl text-ink mb-4">{section.title}</h2>
              <p>{section.body}</p>
            </div>
          ))}

          <div className="border-t border-border pt-8">
            <Link href="/contact" className="text-[11px] tracking-[0.2em] uppercase text-ink border-b border-ink pb-0.5 hover:text-muted hover:border-muted transition-colors">
              Contact Us →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
