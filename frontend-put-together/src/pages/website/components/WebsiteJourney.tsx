import { useWebsiteI18n } from "../i18n";
import { JOURNEY } from "./Constants";
import { Reveal } from "./Hooks";

export default function WebsiteJourney() {
  const { t } = useWebsiteI18n();

  return (
    <section className="bg-[#393381] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {t("Lộ trình từ Việt Nam đến Đức")}
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/85">
          {t("LILA đồng hành từ buổi học đầu tiên ở Hải Phòng đến những bước tiếp theo tại Đức.")}
        </p>

        <ol className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-5">
          {JOURNEY.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 50}>
                <div className="border-t-2 border-[#edc52f] pt-4">
                  <span className="text-xs font-bold text-[#edc52f]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-3 text-sm font-bold leading-6">
                    {t(step.title)}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/80">
                    {t(step.description)}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}