import { ShieldCheck, Clock, Sparkles } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { AppointmentForm } from '../components/AppointmentForm';
import { Reveal } from '../components/Reveal';

export function BookAppointmentPage() {
  return (
    <>
      <PageMeta
        title="Book Appointment"
        description="Interactive appointment enquiry demonstration for Aurelle Dermatology & Wellness by Dynamix Networks."
      />

      <section className="bg-[#F7F6F1] pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="APPOINTMENT ENQUIRY (DEMO)"
                title="Request a consultation at your pace."
                italicWord="your pace"
                description="This interactive enquiry form demonstrates how patients can select a preferred date, time slot, and area of interest."
              />

              <div className="mt-8 space-y-5">
                {[
                  {
                    icon: Clock,
                    title: 'Unhurried Consultations',
                    text: 'Designed around 25–35 minute initial conversations so every question has room.'
                  },
                  {
                    icon: Sparkles,
                    title: 'Clear Options, Zero Pressure',
                    text: 'Informational discussions focused on helping you understand your options comfortably.'
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Privacy-Safe Demo',
                    text: 'No information entered on this page is stored or sent to any external server.'
                  }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-2xl border border-[#26372E]/8 bg-[#EDEFE8] p-5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7F6F1] text-[#71816C]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-serif text-xl text-[#26372E]">{item.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#747B73]">{item.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <AppointmentForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
