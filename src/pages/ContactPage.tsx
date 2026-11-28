import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle2, Info } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Demonstration contact details, clinic timings placeholder, map placeholder, and enquiry form for Aurelle Dermatology & Wellness."
      />

      <section className="bg-[#F7F6F1] pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="CONTACT PLACEHOLDERS"
              title="We are here to help you navigate."
              italicWord="navigate"
              description="All phone numbers, street addresses, and map coordinates below are fictional placeholders for portfolio demonstration by Dynamix Networks."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info Cards + Map Placeholder */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-[#26372E]/10 bg-white p-7 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDEFE8] text-[#71816C]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#747B73]">
                      Clinic Address (Placeholder)
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#26372E]">
                      140 Botanical Courtyard, Suite 2B
                      <br />
                      Demo Wellness District
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDEFE8] text-[#71816C]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#747B73]">
                      Phone (Click-to-Call Placeholder)
                    </p>
                    <a
                      href="tel:+910000000000"
                      className="mt-1 inline-block text-sm font-medium text-[#26372E] hover:text-[#71816C]"
                    >
                      +91 00000 00000 (Demo)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDEFE8] text-[#71816C]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#747B73]">
                      Email (Placeholder)
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#26372E]">
                      hello@aurelle-demo.example
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDEFE8] text-[#71816C]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#747B73]">
                      Clinic Timings (Placeholder)
                    </p>
                    <p className="mt-1 text-sm text-[#26372E]">
                      Monday – Saturday: 10:00 AM – 6:30 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>

                <a
                  href="https://wa.me/910000000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#26372E] px-5 py-3 text-xs font-medium tracking-[0.08em] uppercase text-[#F7F6F1] transition-colors hover:bg-[#71816C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Demo Placeholder
                </a>
              </div>

              {/* Google Maps Placeholder */}
              <div className="overflow-hidden rounded-3xl border border-[#26372E]/10 bg-[#EDEFE8] p-8 text-center">
                <MapPin className="mx-auto h-7 w-7 text-[#71816C]" />
                <p className="mt-3 font-serif text-xl text-[#26372E]">
                  Google Maps Location Placeholder
                </p>
                <p className="mt-1.5 text-xs text-[#747B73]">
                  In a live deployment, an interactive Google Maps embed for the clinic’s real
                  street address appears here.
                </p>
              </div>
            </Reveal>

            {/* Right Contact Enquiry Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="rounded-3xl border border-[#26372E]/10 bg-white p-7 sm:p-10 shadow-[0_24px_60px_-20px_rgba(38,55,46,0.1)]">
                <h2 className="font-serif text-3xl text-[#26372E]">Send a General Enquiry</h2>
                <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-[#EDEFE8] p-4 text-xs text-[#27312C]">
                  <Info className="h-4 w-4 shrink-0 text-[#71816C] mt-0.5" />
                  <p>
                    <strong>Demo Notice:</strong> This general contact form previews front-end
                    interaction only and does not transmit data.
                  </p>
                </div>

                {sent ? (
                  <div className="mt-8 rounded-2xl bg-[#F7F6F1] p-6">
                    <CheckCircle2 className="h-6 w-6 text-[#71816C]" />
                    <p className="mt-3 font-serif text-2xl text-[#26372E]">
                      Demo Message Previewed
                    </p>
                    <p className="mt-1.5 text-sm text-[#747B73]">
                      Thank you, {name}. No message was transmitted in demonstration mode.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="mt-5 rounded-full bg-[#26372E] px-5 py-2.5 text-xs font-medium text-[#F7F6F1]"
                    >
                      Reset Form
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div>
                      <label htmlFor="contactName" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#26372E] mb-2">
                        Your Name *
                      </label>
                      <input
                        id="contactName"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Kabir Verma"
                        className="w-full rounded-xl border border-[#26372E]/15 bg-[#F7F6F1] px-4 py-3 text-sm focus:border-[#71816C] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contactEmail" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#26372E] mb-2">
                        Email Address (Optional)
                      </label>
                      <input
                        id="contactEmail"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-[#26372E]/15 bg-[#F7F6F1] px-4 py-3 text-sm focus:border-[#71816C] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contactMessage" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#26372E] mb-2">
                        Message *
                      </label>
                      <textarea
                        id="contactMessage"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="General scheduling or location questions..."
                        className="w-full rounded-xl border border-[#26372E]/15 bg-[#F7F6F1] px-4 py-3 text-sm focus:border-[#71816C] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="rounded-full bg-[#26372E] px-8 py-3.5 text-sm font-medium text-[#F7F6F1] transition-colors hover:bg-[#71816C]"
                    >
                      Preview Enquiry Submission
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
