import { useWebsiteI18n } from "../i18n";
import { Reveal } from "./Hooks";
import WebsiteSection from "./WebsiteSection";

export default function WebsiteIntro() {
  const { t } = useWebsiteI18n();

  return (
    <WebsiteSection
      id="ve-lila"
      eyebrow="Về LILA"
      title="Chúng tôi không chỉ dạy một ngôn ngữ. Chúng tôi chuẩn bị cho tương lai."
    >
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <Reveal direction="left" distance={28} duration={750}>
          <div className="space-y-5 text-base leading-8 text-[#59566b]">
            <p>
              {t("Hành trình của LILA bắt đầu năm 2012 tại Hải Phòng. Từ năm 2015, trường chính thức mang tên LILA Deutsch Sprachschule.")}
            </p>

            <p>
              {t("Năm 2021, LILA mở cơ sở đầu tiên tại Đức ở Bad Hersfeld. Tại đây, học viên tiếp tục học tiếng, tìm hiểu văn hóa và làm quen với cuộc sống hằng ngày.")}
            </p>

            <p>
              {t("Chúng tôi chú trọng cả bốn kỹ năng Nghe, Nói, Đọc và Viết, kết hợp kiến thức ngôn ngữ với các tình huống thực tế. Mục tiêu là giúp học viên tự tin và chủ động hơn trong cuộc sống, học tập và công việc.")}
            </p>
          </div>
        </Reveal>

        <Reveal
          direction="up"
          distance={24}
          duration={750}
          delay={100}
        >
          <dl className="grid grid-cols-2 gap-7">
            {[
              ["2012", "bắt đầu tại Hải Phòng"],
              ["2021", "mở cơ sở tại Đức"],
              ["A1–B2", "theo khung GER"],
              ["4", "kỹ năng ngôn ngữ"],
            ].map(([value, label]) => (
              <div key={label} className="border-l-2 border-[#393381] pl-4">
                <dt className="text-3xl font-extrabold text-[#393381]">
                  {value}
                </dt>
                <dd className="mt-2 text-sm leading-6 text-[#59566b]">
                  {t(label)}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </WebsiteSection>
  );
}