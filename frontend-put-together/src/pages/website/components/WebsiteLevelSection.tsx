import { useWebsiteI18n } from "../i18n";
import { COURSES, CONTACT } from "./Constants";
import { Reveal } from "./Hooks";
import WebsiteDisclosure from "./WebsiteDisclosure";
import WebsiteSection from "./WebsiteSection";

export default function WebsiteLevelSection() {
  const { t } = useWebsiteI18n();

  return (
    <WebsiteSection
      id="khoa-hoc"
      title="Khóa học tiếng Đức A1 – B2"
      description="Theo khung GER, luyện đều bốn kỹ năng Nghe – Nói – Đọc – Viết, để sử dụng trong cuộc sống, học nghề và công việc."
    >
      <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {COURSES.map((course, index) => (
          <Reveal
            key={course.level}
            direction="up"
            distance={20}
            duration={650}
            delay={index * 65}
            className="h-full min-w-0"
          >
            <article
              id={`khoa-${course.level.toLowerCase()}`}
              className="flex h-full scroll-mt-28 flex-col rounded-lg border-t-4 border-[#393381] bg-[#f5f4fa] p-6"
            >
              <p className="text-3xl font-extrabold tracking-tight text-[#393381]">
                {course.level}
              </p>

              <h3 className="mt-3 text-base font-bold leading-6 text-[#211e35] sm:min-h-12">
                {t(course.title)}
              </h3>

              <p className="mb-6 mt-3 text-sm leading-7 text-[#59566b]">
                {t(course.description)}
              </p>

              <WebsiteDisclosure
                title={t("Nội dung học")}
                className="mt-auto border-t border-[#ded9ec] pt-3"
              >
                <ul className="space-y-4 text-sm leading-7 text-[#59566b]">
                  {course.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-[#8276b5]"
                      />
                      <span>{t(skill)}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                    t("Tư vấn khóa tiếng Đức {level}", { level: course.level }),
                  )}`}
                  className="mt-5 inline-block text-sm font-semibold text-[#393381] underline decoration-[#b4acd2] underline-offset-4 hover:decoration-[#393381]"
                >
                  {t("Hỏi về khóa {level}", { level: course.level })}
                </a>
              </WebsiteDisclosure>
            </article>
          </Reveal>
        ))}
      </div>
    </WebsiteSection>
  );
}