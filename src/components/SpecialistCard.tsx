import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Specialist } from '../data/specialists';

interface SpecialistCardProps {
  specialist: Specialist;
  detailed?: boolean;
}

export function SpecialistCard({ specialist, detailed = false }: SpecialistCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#26372E]/8 bg-white transition-all duration-500 hover:shadow-[0_22px_50px_-20px_rgba(38,55,46,0.14)]">
      <div className="grid grid-cols-1 sm:grid-cols-12">
        <div className="relative sm:col-span-5 overflow-hidden bg-[#EDEFE8] min-h-[300px]">
          <img
            src={specialist.image}
            alt={specialist.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-103"
          />
          <span className="absolute top-4 left-4 rounded-full bg-[#26372E]/85 backdrop-blur-xs px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase text-[#F7F6F1]">
            {specialist.demoLabel}
          </span>
        </div>

        <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#71816C]">
              {specialist.role} — {specialist.demoLabel}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-[#26372E]">
              {specialist.name}
            </h3>

            <p className="mt-4 font-serif text-lg italic leading-relaxed text-[#27312C]/90">
              {specialist.philosophy}
            </p>

            {detailed && (
              <p className="mt-4 text-sm leading-relaxed text-[#747B73]">{specialist.bio}</p>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {specialist.focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full bg-[#EDEFE8] px-3 py-1 text-xs text-[#27312C]"
                >
                  {area}
                </span>
              ))}
            </div>

            {detailed && (
              <ul className="mt-5 space-y-1.5 border-t border-[#E6DED1] pt-4 text-xs text-[#747B73]">
                {specialist.consultationStyle.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C7AE87]" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#E6DED1]/80 pt-4">
            <span className="text-[11px] text-[#747B73]">Fictional Demo Profile</span>
            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#26372E] transition-colors hover:text-[#71816C]"
            >
              Request Consultation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
