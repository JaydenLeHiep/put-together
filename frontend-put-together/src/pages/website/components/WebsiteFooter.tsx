import { Link } from "react-router-dom";
import { CONTACT, COURSES, SOCIAL } from "./Constants";

export default function WebsiteFooter() {
  const socialLinks = [
    { label: "Facebook LILA", href: SOCIAL.facebook },
    { label: "Nhóm cộng đồng", href: SOCIAL.community },
    { label: "Tiếng Đức mỗi ngày", href: SOCIAL.dailyGerman },
  ].filter((item) => item.href);

  return (
    <footer className="border-t-4 border-[#edc52f] bg-[#211c57] py-12 text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="text-base font-bold">
              LILA Deutsch Sprachschule
            </Link>

            <p className="mt-4 text-sm leading-7 text-white/80">
              Leipzig – sắp khai trương
              <br />
              Bad Hersfeld · Dudenstraße 1
              <br />
              Hải Phòng
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold">Khóa học</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {COURSES.map((course) => (
                <li key={course.level}>
                  <a
                    href={`#khoa-${course.level.toLowerCase()}`}
                    className="hover:text-[#edc52f]"
                  >
                    Tiếng Đức {course.level}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold">Du học & Visa</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li><a href="#visa-tieng">Học tiếng</a></li>
              <li><a href="#visa-hoc-nghe">Học nghề</a></li>
              <li><a href="#visa-dai-hoc">Làm việc</a></li>
              <li><a href="#visa-du-hoc">Đại học</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold">Liên hệ</h2>

            <a
              href={`mailto:${CONTACT.email}`}
              className="mt-4 block break-words text-sm text-white/80 hover:text-[#edc52f]"
            >
              {CONTACT.email}
            </a>

            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="mt-3 block text-sm text-white/80 hover:text-[#edc52f]"
              >
                {item.label} ↗
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-xs text-white/70">
          © {new Date().getFullYear()} LILA Deutsch Sprachschule
        </div>
      </div>
    </footer>
  );
}