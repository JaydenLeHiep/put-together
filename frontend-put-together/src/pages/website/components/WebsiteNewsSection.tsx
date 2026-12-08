import { useWebsiteI18n } from "../i18n";
import { GUIDES, SOCIAL } from "./Constants";
import { Reveal } from "./Hooks";
import WebsiteSection from "./WebsiteSection";

export default function WebsiteNewsSection() {
  const { t } = useWebsiteI18n();

  return (
    <WebsiteSection
      id="cam-nang"
      title="Cẩm nang cho người mới sang Đức"
      description="Những chủ đề LILA cùng bạn tìm hiểu trước và sau khi đến Đức."
      muted
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GUIDES.map((guide, index) => (
          <Reveal
            key={guide.title}
            direction="up"
            distance={14}
            duration={600}
            delay={(index % 3) * 60}
            className="h-full"
          >
            <article className="h-full rounded-lg bg-white p-6">
              <p className="text-[10px] font-bold tracking-wide text-[#393381]">
                {t(guide.category)}
              </p>

              <h3 className="mt-3 text-base font-bold leading-6 text-[#211e35]">
                {t(guide.title)}
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#59566b]">
                {t(guide.description)}
              </p>
            </article>
          </Reveal>
        ))}
      </div>


      {(SOCIAL.community || SOCIAL.dailyGerman) && (
        <div className="mt-7 flex flex-wrap gap-3">
          {SOCIAL.community && (
            <a
              href={SOCIAL.community}
              target="_blank"
              rel="noreferrer"
              className="website-button inline-flex min-h-11 items-center rounded border border-[#393381] bg-white px-5 py-3 text-sm font-semibold text-[#393381]"
            >
              {t("Tham gia nhóm cộng đồng")} ↗
            </a>
          )}

          {SOCIAL.dailyGerman && (
            <a
              href={SOCIAL.dailyGerman}
              target="_blank"
              rel="noreferrer"
              className="website-button inline-flex min-h-11 items-center rounded border border-[#393381] bg-white px-5 py-3 text-sm font-semibold text-[#393381]"
            >
              {t("Tiếng Đức mỗi ngày")} ↗
            </a>
          )}
        </div>
      )}

    </WebsiteSection>
  );
}