import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

export function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description="Demonstration privacy notice for the Aurelle Dermatology & Wellness portfolio website by Dynamix Networks."
      />

      <section className="bg-[#F7F6F1] pt-14 pb-24 sm:pt-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="DEMONSTRATION NOTICE"
              title="Privacy Policy"
              description="Last updated for portfolio demonstration by Dynamix Networks."
            />

            <div className="mt-10 space-y-6 text-sm sm:text-base leading-relaxed text-[#747B73]">
              <div className="rounded-2xl border border-[#26372E]/10 bg-[#EDEFE8] p-6 text-[#27312C]">
                <strong>Important Notice:</strong> Aurelle Dermatology &amp; Wellness is a
                fictional clinic brand created solely as a portfolio demonstration project by{' '}
                <strong>Dynamix Networks</strong>. No real medical services are offered on this
                website.
              </div>

              <h2 className="font-serif text-2xl text-[#26372E] pt-2">
                1. Demonstration Form Behaviour
              </h2>
              <p>
                Interactive forms on this website (including the Appointment Enquiry form and
                Contact Enquiry form) operate strictly in client-side demonstration mode. Entries
                are validated in your browser to showcase user experience and are not transmitted
                to a backend server, database, or third-party service.
              </p>

              <h2 className="font-serif text-2xl text-[#26372E] pt-2">
                2. No Collection of Sensitive Health Information
              </h2>
              <p>
                Visitors should not enter sensitive personal, financial, or medical health
                information into any demonstration form.
              </p>

              <h2 className="font-serif text-2xl text-[#26372E] pt-2">
                3. Fictional Profiles &amp; Placeholders
              </h2>
              <p>
                All specialist profiles, clinic addresses, phone numbers, email addresses, and
                sample testimonial layouts are fictional placeholders intended to demonstrate
                healthcare website architecture.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
