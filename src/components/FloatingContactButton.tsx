import { useState } from 'react';
import { MessageCircle, X, Phone, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

export function FloatingContactButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-72 rounded-2xl border border-[#26372E]/12 bg-[#F7F6F1] p-5 shadow-[0_24px_60px_-15px_rgba(38,55,46,0.28)]"
          >
            <div className="flex items-start justify-between border-b border-[#E6DED1] pb-3">
              <div>
                <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#71816C]">
                  Demo Desk
                </p>
                <p className="font-serif text-lg font-medium text-[#26372E]">
                  Quick Contact Preview
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick contact"
                className="rounded-full p-1 text-[#747B73] hover:bg-[#EDEFE8] hover:text-[#26372E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#747B73]">
              Replaceable WhatsApp &amp; phone integration placeholder for clinic demonstrations.
            </p>

            <div className="mt-4 space-y-2">
              <a
                href="https://wa.me/910000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-[#26372E] px-4 py-2.5 text-xs font-medium text-[#F7F6F1] transition-colors hover:bg-[#71816C]"
              >
                <span>WhatsApp Demo (+91 00000 00000)</span>
                <MessageCircle className="h-3.5 w-3.5" />
              </a>

              <a
                href="tel:+910000000000"
                className="flex items-center justify-between rounded-xl border border-[#26372E]/15 bg-white px-4 py-2.5 text-xs font-medium text-[#26372E] transition-colors hover:bg-[#EDEFE8]"
              >
                <span>Click-to-Call Placeholder</span>
                <Phone className="h-3.5 w-3.5 text-[#71816C]" />
              </a>

              <Link
                to="/book-appointment"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl border border-[#26372E]/15 bg-white px-4 py-2.5 text-xs font-medium text-[#26372E] transition-colors hover:bg-[#EDEFE8]"
              >
                <span>Open Booking Enquiry Form</span>
                <Calendar className="h-3.5 w-3.5 text-[#71816C]" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle quick contact options"
        className="group flex h-13 w-13 items-center justify-center rounded-full bg-[#26372E] text-[#F7F6F1] shadow-[0_14px_35px_-8px_rgba(38,55,46,0.45)] transition-all duration-300 hover:scale-105 hover:bg-[#71816C]"
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>
    </div>
  );
}
