import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileCallButton } from "@/components/mobile-call-button";

export const metadata = {
  title: "Privacy Policy | Local Girl Cleaning LLC",
  description:
    "Privacy Policy for Local Girl Cleaning LLC. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-32 md:pt-36 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">
              Last Updated: January 2026
            </p>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Introduction
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Local Girl Cleaning LLC (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to
                protecting your privacy. This Privacy Policy explains how we
                collect, use, disclose, and safeguard your information when you
                visit our website or use our cleaning services.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Information We Collect
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may collect information about you in a variety of ways,
                including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>
                  <strong className="text-foreground">Personal Data:</strong>{" "}
                  Name, email address, phone number, home address, and other
                  contact information you provide when requesting a quote or
                  booking our services.
                </li>
                <li>
                  <strong className="text-foreground">Service Information:</strong>{" "}
                  Details about your property, cleaning preferences, special
                  instructions, and service history.
                </li>
                <li>
                  <strong className="text-foreground">Payment Information:</strong>{" "}
                  Billing address and payment method details processed through
                  secure third-party payment processors.
                </li>
                <li>
                  <strong className="text-foreground">Website Usage Data:</strong>{" "}
                  IP address, browser type, operating system, and pages visited
                  on our website.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                How We Use Your Information
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Provide, operate, and maintain our cleaning services</li>
                <li>Process your bookings and payments</li>
                <li>
                  Communicate with you about appointments, updates, and
                  promotions
                </li>
                <li>Improve our website and services</li>
                <li>Respond to your inquiries and support requests</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Information Sharing
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We do not sell, trade, or rent your personal information to
                third parties. We may share your information only in the
                following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-4">
                <li>
                  With service providers who assist us in operating our business
                  (e.g., payment processors, scheduling software)
                </li>
                <li>To comply with legal requirements or court orders</li>
                <li>To protect our rights, privacy, safety, or property</li>
                <li>With your consent</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Data Security
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We implement appropriate technical and organizational security
                measures to protect your personal information against
                unauthorized access, alteration, disclosure, or destruction.
                However, no method of transmission over the Internet or
                electronic storage is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Your Rights
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                You have the right to access, correct, or delete your personal
                information. You may also opt out of receiving marketing
                communications from us at any time. To exercise these rights,
                please contact us using the information below.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Cookies
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Our website may use cookies to enhance your browsing experience.
                You can set your browser to refuse cookies or alert you when
                cookies are being sent. However, some features of our website
                may not function properly without cookies.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Changes to This Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time. We will
                notify you of any changes by posting the new Privacy Policy on
                this page and updating the &quot;Last Updated&quot; date. We encourage
                you to review this Privacy Policy periodically.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Contact Us
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about this Privacy Policy, please
                contact us at:
              </p>
              <div className="mt-4 p-6 bg-muted rounded-xl">
                <p className="font-semibold text-foreground">
                  Local Girl Cleaning LLC
                </p>
                <p className="text-muted-foreground">
                  2556 Sparkle Ln, North Port, FL 34286
                </p>
                <p className="text-muted-foreground">
                  Email: info@arrowheaditconsultingfl.com
                </p>
                <p className="text-muted-foreground">Phone: (754) 293-6778</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
      <MobileCallButton />
    </div>
  );
}
