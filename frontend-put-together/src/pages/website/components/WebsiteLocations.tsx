import { useWebsiteI18n } from "../i18n";
import { CONTACT, LOCATIONS } from "./Constants";
import { Reveal } from "./Hooks";
import WebsiteSection from "./WebsiteSection";

export default function WebsiteLocations() {
  const { t } = useWebsiteI18n();

  return (
    <WebsiteSection id="dia-diem" title="Ba địa điểm – một hành trình">
      <div className="grid gap-5 md:grid-cols-3">
        {LOCATIONS.map((location, index) => (
          <Reveal
            key={location.name}
            direction={
              index === 0
                ? "left"
                : index === 2
                  ? "right"
                  : "up"
            }
            distance={26}
            duration={750}
            delay={index * 60}
            className="h-full"
          >
            <article className="h-full overflow-hidden rounded-lg border border-[#e3e0ec] bg-white">
              {location.image ? (
                <img
                  src={location.image}
                  alt={t("Không gian học tập tại LILA {location}", { location: location.name })}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={500}
                  className="aspect-[8/5] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[8/5] flex-col items-center justify-center bg-[#393381] p-6 text-center">
                  <p className="text-xs font-bold tracking-widest text-[#edc52f]">
                    {t("ĐANG HOÀN THIỆN")}
                  </p>
                  <p className="mt-3 text-2xl font-bold text-white">
                    {t("Sắp khai trương")}
                  </p>
                </div>
              )}

              <div className="p-6">
                <p className="text-[10px] font-bold tracking-wide text-[#393381]">
                  {t(location.tag)}
                </p>

                <h3 className="mt-2 text-xl font-bold text-[#211e35]">
                  {location.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#59566b]">
                  {t(location.description)}
                </p>

                {location.name === "Bad Hersfeld" && (
                  <a
                    href={CONTACT.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 block text-sm font-semibold text-[#393381] hover:underline"
                  >
                    {CONTACT.address} ↗
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </WebsiteSection>
  );
}