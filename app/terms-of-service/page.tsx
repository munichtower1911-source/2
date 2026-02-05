import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MobileCallButton } from "@/components/mobile-call-button";

export const metadata = {
  title: "Terms of Service | Local Girl Cleaning LLC",
  description:
    "Terms of Service for Local Girl Cleaning LLC. Read our terms and conditions for using our cleaning services.",
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-32 md:pt-36 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Terms of Service
            </h1>
            <p className="text-muted-foreground">
              Last Updated: January 2026
            </p>
          </div>

          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Agreement to Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing our website or using the cleaning services provided
                by Local Girl Cleaning LLC (&quot;Company,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;),
                you agree to be bound by these Terms of Service. If you do not
                agree with any part of these terms, you may not use our
                services.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Services
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Local Girl Cleaning LLC provides residential and commercial
                cleaning services in North Port, FL and surrounding areas. Our
                services include but are not limited to standard cleaning, deep
                cleaning, move-in/move-out cleaning, and specialty cleaning
                services as described on our website.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Booking and Scheduling
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>
                  All bookings are subject to availability and confirmation by
                  our team.
                </li>
                <li>
                  Accurate information about your property (size, condition,
                  specific needs) must be provided at the time of booking.
                </li>
                <li>
                  We reserve the right to adjust pricing if the actual
                  conditions differ significantly from what was described.
                </li>
                <li>
                  A valid contact number and address must be provided for all
                  appointments.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Cancellation Policy
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>
                  <strong className="text-foreground">48+ hours notice:</strong>{" "}
                  Full refund or free rescheduling.
                </li>
                <li>
                  <strong className="text-foreground">24-48 hours notice:</strong>{" "}
                  50% cancellation fee may apply.
                </li>
                <li>
                  <strong className="text-foreground">Less than 24 hours:</strong>{" "}
                  Full service charge may apply.
                </li>
                <li>
                  <strong className="text-foreground">No-shows:</strong> Full
                  service charge will be applied.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Payment Terms
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>
                  Payment is due upon completion of services unless otherwise
                  agreed in writing.
                </li>
                <li>
                  We accept cash, credit cards, and other payment methods as
                  specified at the time of booking.
                </li>
                <li>
                  Recurring service customers may be eligible for monthly
                  billing arrangements.
                </li>
                <li>
                  Late payments may incur additional fees and suspension of
                  services.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Access to Property
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                You agree to provide safe and reasonable access to your property
                at the scheduled time. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-4">
                <li>Securing pets in a safe area during the cleaning</li>
                <li>
                  Ensuring the property is accessible (keys, codes, or someone
                  present)
                </li>
                <li>
                  Informing us of any hazards, security systems, or special
                  entry instructions
                </li>
                <li>
                  Removing valuable items, cash, or jewelry from open areas
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Our Commitment
              </h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>
                  We carry liability insurance to cover accidental damage during
                  our services.
                </li>
                <li>All our cleaners are background-checked and trained.</li>
                <li>
                  We use eco-friendly, high-quality cleaning products unless you
                  request otherwise.
                </li>
                <li>
                  If you are not satisfied with our service, please contact us
                  within 24 hours, and we will make it right.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Limitation of Liability
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Local Girl Cleaning LLC shall not be liable for any indirect,
                incidental, special, consequential, or punitive damages arising
                out of or related to your use of our services. Our total
                liability shall not exceed the amount paid for the specific
                service in question.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-4">
                We are not responsible for:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
                <li>Pre-existing damage or wear to property</li>
                <li>
                  Items of extraordinary value not disclosed prior to service
                </li>
                <li>
                  Damage caused by defective fixtures, surfaces, or appliances
                </li>
                <li>Loss of items left unsecured</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Satisfaction Guarantee
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Your satisfaction is our priority. If you are not completely
                satisfied with our cleaning service, please contact us within 24
                hours of service completion. We will return to re-clean the
                areas of concern at no additional charge.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Changes to Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these Terms of Service at any
                time. Changes will be effective immediately upon posting to our
                website. Your continued use of our services after any changes
                indicates your acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Governing Law
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms of Service shall be governed by and construed in
                accordance with the laws of the State of Florida, without regard
                to its conflict of law provisions.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Contact Us
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have any questions about these Terms of Service, please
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
