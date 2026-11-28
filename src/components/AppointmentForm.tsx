import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Info, Calendar } from 'lucide-react';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  timeSlot: string;
  areaOfInterest: string;
  message: string;
  consent: boolean;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  preferredDate?: string;
  timeSlot?: string;
  areaOfInterest?: string;
  consent?: string;
}

const INITIAL_STATE: FormState = {
  fullName: '',
  phone: '',
  email: '',
  preferredDate: '',
  timeSlot: 'Morning (10:00 AM – 12:30 PM)',
  areaOfInterest: 'Skin Consultation',
  message: '',
  consent: false
};

export function AppointmentForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s()-]/g, '');
    if (!cleanPhone || !/^\+?\d{7,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid phone number (7–15 digits).';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    }
    if (!form.timeSlot) {
      nextErrors.timeSlot = 'Please select a preferred time slot.';
    }
    if (!form.areaOfInterest) {
      nextErrors.areaOfInterest = 'Please choose an area of interest.';
    }
    if (!form.consent) {
      nextErrors.consent = 'Please acknowledge the demonstration notice before submitting.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData(form);
    }, 850);
  };

  const handleReset = () => {
    setForm(INITIAL_STATE);
    setErrors({});
    setSubmittedData(null);
  };

  if (submittedData) {
    return (
      <div className="rounded-3xl border border-[#71816C]/30 bg-white p-8 sm:p-10 shadow-[0_24px_60px_-20px_rgba(38,55,46,0.12)]">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EDEFE8] text-[#71816C]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <span className="mt-4 inline-block rounded-full bg-[#EDEFE8] px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-[#26372E]">
          Demo Mode Submission
        </span>
        <h3 className="mt-3 font-serif text-3xl font-normal text-[#26372E]">
          Enquiry Preview Recorded
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#747B73]">
          Thank you, <strong className="text-[#26372E]">{submittedData.fullName}</strong>. This
          demonstration confirms how the appointment enquiry interface validates and displays a
          request. <strong className="text-[#26372E]">No data was transmitted or stored</strong>, and
          this does not schedule a real medical appointment.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-[#F7F6F1] p-5 text-xs">
          <div>
            <span className="text-[#747B73] block">Area of Interest</span>
            <span className="font-medium text-[#26372E]">{submittedData.areaOfInterest}</span>
          </div>
          <div>
            <span className="text-[#747B73] block">Preferred Date &amp; Slot</span>
            <span className="font-medium text-[#26372E]">
              {submittedData.preferredDate} · {submittedData.timeSlot}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#26372E] px-6 py-3 text-xs font-medium tracking-[0.08em] uppercase text-[#F7F6F1] transition-colors hover:bg-[#71816C]"
        >
          Reset Demo Form
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#26372E]/10 bg-white p-6 sm:p-10 shadow-[0_24px_60px_-20px_rgba(38,55,46,0.12)]"
    >
      {/* Clear Demo Banner */}
      <div className="mb-7 flex items-start gap-3 rounded-2xl bg-[#EDEFE8] p-4 text-xs leading-relaxed text-[#27312C]">
        <Info className="h-4 w-4 shrink-0 text-[#71816C] mt-0.5" />
        <p>
          <strong>Demonstration Mode:</strong> This form showcases interactive validation and UX for
          Dynamix Networks. Please do not enter sensitive personal or medical details; nothing is
          transmitted to a live clinic.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#26372E] mb-2">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="e.g., Ananya Sharma"
            className="w-full rounded-xl border border-[#26372E]/15 bg-[#F7F6F1] px-4 py-3 text-sm text-[#27312C] placeholder:text-[#747B73]/60 focus:border-[#71816C] focus:bg-white focus:outline-none"
          />
          {errors.fullName && <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phone" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#26372E] mb-2">
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 00000 00000"
            className="w-full rounded-xl border border-[#26372E]/15 bg-[#F7F6F1] px-4 py-3 text-sm text-[#27312C] placeholder:text-[#747B73]/60 focus:border-[#71816C] focus:bg-white focus:outline-none"
          />
          {errors.phone && <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>}
        </div>

        {/* Email Address */}
        <div>
          <label htmlFor="email" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#26372E] mb-2">
            Email Address (Optional)
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@example.com"
            className="w-full rounded-xl border border-[#26372E]/15 bg-[#F7F6F1] px-4 py-3 text-sm text-[#27312C] placeholder:text-[#747B73]/60 focus:border-[#71816C] focus:bg-white focus:outline-none"
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>}
        </div>

        {/* Preferred Date */}
        <div>
          <label htmlFor="preferredDate" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#26372E] mb-2">
            Preferred Appointment Date *
          </label>
          <input
            id="preferredDate"
            type="date"
            value={form.preferredDate}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            className="w-full rounded-xl border border-[#26372E]/15 bg-[#F7F6F1] px-4 py-3 text-sm text-[#27312C] focus:border-[#71816C] focus:bg-white focus:outline-none"
          />
          {errors.preferredDate && <p className="mt-1.5 text-xs text-red-700">{errors.preferredDate}</p>}
        </div>

        {/* Preferred Time Slot */}
        <div>
          <label htmlFor="timeSlot" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#26372E] mb-2">
            Preferred Time Slot *
          </label>
          <select
            id="timeSlot"
            value={form.timeSlot}
            onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
            className="w-full rounded-xl border border-[#26372E]/15 bg-[#F7F6F1] px-4 py-3 text-sm text-[#27312C] focus:border-[#71816C] focus:bg-white focus:outline-none"
          >
            <option>Morning (10:00 AM – 12:30 PM)</option>
            <option>Afternoon (12:30 PM – 3:30 PM)</option>
            <option>Evening (3:30 PM – 6:30 PM)</option>
          </select>
          {errors.timeSlot && <p className="mt-1.5 text-xs text-red-700">{errors.timeSlot}</p>}
        </div>

        {/* Area of Interest */}
        <div className="sm:col-span-2">
          <label htmlFor="areaOfInterest" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#26372E] mb-2">
            Area of Interest *
          </label>
          <select
            id="areaOfInterest"
            value={form.areaOfInterest}
            onChange={(e) => setForm({ ...form, areaOfInterest: e.target.value })}
            className="w-full rounded-xl border border-[#26372E]/15 bg-[#F7F6F1] px-4 py-3 text-sm text-[#27312C] focus:border-[#71816C] focus:bg-white focus:outline-none"
          >
            <option value="Skin Consultation">Skin Consultation</option>
            <option value="Hair Consultation">Hair Consultation</option>
            <option value="Dermatology">Dermatology</option>
            <option value="Skin Wellness">Skin Wellness</option>
            <option value="Other">Other</option>
          </select>
          {errors.areaOfInterest && (
            <p className="mt-1.5 text-xs text-red-700">{errors.areaOfInterest}</p>
          )}
        </div>

        {/* Additional Message */}
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-xs font-medium uppercase tracking-[0.14em] text-[#26372E] mb-2">
            Additional Message (Optional)
          </label>
          <textarea
            id="message"
            rows={3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="General scheduling preferences (please avoid sharing sensitive health details in this demo)..."
            className="w-full rounded-xl border border-[#26372E]/15 bg-[#F7F6F1] px-4 py-3 text-sm text-[#27312C] placeholder:text-[#747B73]/60 focus:border-[#71816C] focus:bg-white focus:outline-none"
          />
        </div>

        {/* Consent Checkbox */}
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              className="mt-1 h-4 w-4 rounded border-[#26372E]/30 accent-[#26372E]"
            />
            <span className="text-xs leading-relaxed text-[#747B73]">
              I understand this is a fictional demonstration website by Dynamix Networks and consent
              to previewing the simulated enquiry flow without transmitting real patient data.
            </span>
          </label>
          {errors.consent && <p className="mt-1.5 text-xs text-red-700">{errors.consent}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-7 inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#26372E] px-8 py-3.5 text-sm font-medium text-[#F7F6F1] transition-all duration-300 hover:bg-[#71816C] disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Simulating Enquiry...</span>
          </>
        ) : (
          <>
            <Calendar className="h-4 w-4" />
            <span>Submit Demo Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
