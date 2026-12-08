import { useWebsiteI18n } from "../i18n";
import { GOALS } from "./Constants";
import { Reveal } from "./Hooks";
import WebsiteSection from "./WebsiteSection";

export default function WebsiteProgramCards() {
  const { t } = useWebsiteI18n();

  return (
    <WebsiteSection
      id="lo-trinh"
      title="Bạn muốn sang Đức để …"
      description="Chọn mục tiêu – chúng tôi cùng bạn tìm hiểu lộ trình, trình độ tiếng và giấy tờ cần chuẩn bị."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GOALS.map((goal, index) => (
          <Reveal
            key={goal.title}
            direction="up"
            distance={24}
            duration={650}
            delay={index * 70}
            className="h-full"
          >
            <article className="website-card flex h-full flex-col rounded-lg border border-[#e3e0ec] bg-white p-6">
              <p className="text-[11px] font-bold tracking-wide text-[#393381]">
                {t(goal.tag)}
              </p>

              <h3 className="mt-3 text-lg font-bold leading-7 text-[#211e35] sm:min-h-14">
                {t(goal.title)}
              </h3>

              <p className="mb-6 mt-3 text-sm leading-7 text-[#59566b]">
                {t(goal.description)}
              </p>

              <a
                href={goal.href}
                className="mt-auto text-sm font-bold text-[#393381] hover:underline"
              >
                {t("Xem chi tiết")} →
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </WebsiteSection>
  );
}