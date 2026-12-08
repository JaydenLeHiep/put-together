import { useWebsiteI18n } from "../i18n";
import { VISA_SERVICES } from "./Constants";
import { Reveal } from "./Hooks";
import WebsiteDisclosure from "./WebsiteDisclosure";
import WebsiteSection from "./WebsiteSection";

export default function WebsiteServiceSection() {
  const { t } = useWebsiteI18n();

  return (
    <WebsiteSection
      id="visa"
      eyebrow="Du học & Visa"
      title="Chuẩn bị lộ trình phù hợp với bạn"
      description="Tư vấn theo nền tảng học vấn, kinh nghiệm, trình độ tiếng Đức và mục tiêu cá nhân."
      muted
    >
      <div className="grid items-start gap-4 md:grid-cols-2">
        {VISA_SERVICES.map((service, index) => (
          <Reveal
            key={service.id}
            direction={index % 2 === 0 ? "left" : "right"}
            distance={22}
            duration={650}
            delay={(index % 2) * 70}
          >
            <WebsiteDisclosure
              id={service.id}
              number={String(index + 1).padStart(2, "0")}
              title={t(service.title)}
              className="rounded-lg border border-[#e3e0ec] bg-white px-5 pb-3 pt-4"
            >
              <div className="border-t border-[#efedf5] pb-3 pt-4">
                <p className="text-sm leading-7 text-[#59566b]">
                  {t(service.description)}
                </p>

                <a
                  href="#lien-he"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#393381] hover:underline"
                >
                  {t("Liên hệ tư vấn")}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </WebsiteDisclosure>
          </Reveal>
        ))}
      </div>

      <p className="mt-7 max-w-[90ch] text-[13px] leading-6 text-[#6b677c]">
        {t("Điều kiện phụ thuộc vào hồ sơ, mục đích lưu trú và quy định hiện hành. LILA hỗ trợ tư vấn và chuẩn bị giấy tờ. Quyết định cấp visa thuộc thẩm quyền của các cơ quan Đức có trách nhiệm.")}
      </p>
    </WebsiteSection>
  );
}