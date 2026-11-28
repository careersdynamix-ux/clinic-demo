interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  italicWord?: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  italicWord,
  description,
  align = 'left',
  light = false,
  className = ''
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  const renderTitle = () => {
    if (!italicWord || !title.includes(italicWord)) {
      return title;
    }
    const parts = title.split(italicWord);
    return (
      <>
        {parts[0]}
        <span className="italic font-normal text-[#71816C]">{italicWord}</span>
        {parts.slice(1).join(italicWord)}
      </>
    );
  };

  return (
    <div className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <p
          className={`text-[11px] font-medium tracking-[0.22em] uppercase mb-3 ${
            light ? 'text-[#C7AE87]' : 'text-[#71816C]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal leading-[1.15] ${
          light ? 'text-[#F7F6F1]' : 'text-[#26372E]'
        }`}
      >
        {renderTitle()}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            light ? 'text-[#E6DED1]/90' : 'text-[#747B73]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
