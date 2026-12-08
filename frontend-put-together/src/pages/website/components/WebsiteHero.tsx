import { useWebsiteI18n } from "../i18n";
import { WEBSITE_IMAGES } from "../images";
import WebsiteCaption from "./WebsiteCaption";

export default function WebsiteHero() {
  const { t } = useWebsiteI18n();

  return (
    <section className="bg-[#f5f4fa] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <p className="website-hero-enter mb-5 text-[11px] font-bold uppercase leading-6 tracking-[0.14em] text-[#393381] sm:text-xs">
            {t("LILA Deutsch Sprachschule · Từ 2012")}
          </p>

          <h1 className="website-hero-enter website-hero-delay-1 max-w-xl text-4xl font-extrabold leading-[1.16] tracking-tight text-[#211e35] sm:text-5xl">
            {t("Học tiếng Đức.")}
            <br />
            {t("Chuẩn bị cho tương lai tại Đức.")}
          </h1>

          <p className="website-hero-enter website-hero-delay-2 mt-6 max-w-[52ch] text-base leading-8 text-[#59566b]">
            {t("Khóa học A1–B2 theo khung tham chiếu châu Âu (GER) và tư vấn lộ trình học nghề, đại học và làm việc tại Đức – từ Hải Phòng đến nước Đức.")}
          </p>

          <div className="website-hero-enter website-hero-delay-3 mt-8 flex flex-wrap gap-3">
            <a
              href="#khoa-hoc"
              className="website-button inline-flex min-h-12 items-center justify-center rounded bg-[#393381] px-6 py-3 text-sm font-bold text-white hover:bg-[#29235f]"
            >
              {t("Xem khóa học")}
            </a>

            <a
              href="#lo-trinh"
              className="website-button inline-flex min-h-12 items-center justify-center rounded border border-[#393381] bg-white px-6 py-3 text-sm font-bold text-[#393381] hover:bg-[#eceaf7]"
            >
              {t("Tìm lộ trình phù hợp")}
            </a>
          </div>
        </div>

        <figure className="min-w-0">
          <div className="overflow-hidden rounded-lg">
            <img
              src={WEBSITE_IMAGES.hero}
              alt={t("Học viên LILA tại buổi giao lưu ẩm thực Việt Nam với khách Đức")}
              width={1200}
              height={900}
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <WebsiteCaption
            title="Giao lưu ẩm thực Việt – Đức"
            description="Học viên LILA tổ chức “Kulinarische Reise durch Vietnam” cho khách Đức."
          />
        </figure>
      </div>
    </section>
  );
}