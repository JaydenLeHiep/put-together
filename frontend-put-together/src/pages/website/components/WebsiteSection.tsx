import { useWebsiteI18n } from "../i18n";
import type { ReactNode } from "react";
import { Reveal } from "./Hooks";

interface WebsiteSectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  muted?: boolean;
  children: ReactNode;
}

export default function WebsiteSection({
  id,
  eyebrow,
  title,
  description,
  muted = false,
  children,
}: WebsiteSectionProps) {
  const { t } = useWebsiteI18n();

  return (
    <section
      id={id}
      className={`scroll-mt-24 py-16 sm:py-20 ${
        muted ? "bg-[#f5f4fa]" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-9 max-w-3xl sm:mb-10">
            {eyebrow && (
              <p className="mb-3 text-[11px] font-bold uppercase leading-6 tracking-[0.14em] text-[#393381]">
                {t(eyebrow)}
              </p>
            )}

            <h2 className="website-heading text-2xl font-bold leading-[1.3] tracking-tight text-[#211e35] sm:text-3xl">
              {t(title)}
            </h2>

            {description && (
              <p className="mt-4 max-w-[68ch] text-[15px] leading-7 text-[#59566b] sm:text-base">
                {t(description)}
              </p>
            )}
          </div>
        </Reveal>

        {children}
      </div>
    </section>
  );
}