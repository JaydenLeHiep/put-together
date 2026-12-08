import { useWebsiteI18n } from "../i18n";
import { CONTACT } from "./Constants";
import { Reveal } from "./Hooks";

export default function WebsiteContact() {
  const { t } = useWebsiteI18n();

  const subject = encodeURIComponent(t("Đặt lịch tư vấn với LILA"));
  const body = encodeURIComponent(
    [
      t("Xin chào LILA,"),
      "",
      t("Tôi muốn được tư vấn về:"),
      t("Trình độ tiếng Đức hiện tại:"),
      t("Thời gian có thể liên hệ:"),
      "",
      t("Xin cảm ơn."),
    ].join("\n"),
  );

  return (
    <section
      id="lien-he"
      className="scroll-mt-24 bg-[#edc52f] py-12 sm:py-14"
    >
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-7 px-5 sm:px-8 md:flex-row md:items-center">
        <Reveal
          direction="left"
          distance={26}
          duration={700}
          className="min-w-0 flex-1"
        >
          <h2 className="text-2xl font-extrabold tracking-tight text-[#211e35]">
            {t("Chưa biết bắt đầu từ đâu?")}
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#302b40]">
            {t("Gửi email để trao đổi mục tiêu và hẹn thời gian tư vấn phù hợp với bạn.")}
          </p>

          <a
            href={`mailto:${CONTACT.email}`}
            className="mt-2 inline-block break-words text-sm font-semibold text-[#211e35] underline underline-offset-4"
          >
            {CONTACT.email}
          </a>
        </Reveal>

        <Reveal
          direction="up"
          distance={22}
          duration={700}
          delay={100}
          className="shrink-0 self-start md:self-center"
        >
          <a
            href={`mailto:${CONTACT.email}?subject=${subject}&body=${body}`}
            className="website-button inline-flex min-h-12 items-center justify-center rounded bg-[#211c57] px-6 py-3 text-sm font-bold text-white hover:bg-[#393381]"
          >
            {t("Đặt lịch tư vấn")} →
          </a>
        </Reveal>
      </div>
    </section>
  );
}