import { useState } from "react";
import lilaLogo from "../../../assets/Logo.webp";
import { NAV_ITEMS } from "./Constants";
import { LANGUAGES, useWebsiteI18n } from "../i18n";

export default function WebsiteNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage, t } = useWebsiteI18n();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      {/* Thanh thông tin */}
      <div className="bg-[#211c57] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-1 text-xs sm:px-8">
          <span>Leipzig · Bad Hersfeld · Hải Phòng</span>

          <div
            role="group"
            aria-label={t("Ngôn ngữ")}
            className="flex items-center gap-1"
          >
            {LANGUAGES.map(({ code, label, short }) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-label={label}
                aria-pressed={language === code}
                onClick={() => setLanguage(code)}
                className={`min-h-9 rounded px-2.5 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  language === code
                    ? "bg-white text-[#211c57]"
                    : "text-white/80 hover:bg-white/15 hover:text-white"
                }`}
              >
                {short}
              </button>
            ))}
          </div>
        </div>
      </div>

      <header
        data-website-header
        className="website-header sticky top-0 z-50 border-b border-[#e8e6f0] bg-white"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            closeMenu();
          }
        }}
      >
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-5 px-5 sm:px-8">
          {/* Logo: trở về đầu trang */}
          <a
            href="#"
            data-scroll-top
            aria-label={t("LILA – Về đầu trang")}
            onClick={closeMenu}
            className="shrink-0"
          >
            <img
              src={lilaLogo}
              alt=""
              width={1064}
              height={473}
              className="block h-12 w-auto [image-orientation:none]"
            />
          </a>

          {/* Điều hướng desktop */}
          <nav
            aria-label={t("Điều hướng chính")}
            className="hidden items-center gap-5 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="website-nav-link whitespace-nowrap text-sm font-semibold text-[#302d42] transition-colors hover:text-[#5b50b5]"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          {/* Nút tư vấn desktop */}
          <a
            href="#lien-he"
            className="website-button hidden min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded bg-[#393381] px-4 py-3 text-sm font-bold text-white hover:bg-[#29235f] lg:inline-flex"
          >
            {t("Đặt lịch tư vấn")}
          </a>

          {/* Nút menu mobile */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="lila-mobile-nav"
            aria-label={t(menuOpen ? "Đóng menu" : "Mở menu")}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded border border-[#dedbe9] px-4 py-2 text-sm font-semibold text-[#393381] transition-colors hover:bg-[#f5f4fa] lg:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              className="h-5 w-5"
            >
              {menuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>

            {t(menuOpen ? "Đóng" : "Menu")}
          </button>
        </div>

        {/* Nội dung menu mobile */}
        <nav
          id="lila-mobile-nav"
          aria-label={t("Điều hướng trên điện thoại")}
          hidden={!menuOpen}
          className="border-t border-[#e8e6f0] bg-white lg:hidden"
        >
          <div
            key={menuOpen ? "open" : "closed"}
            className={`mx-auto max-h-[calc(100dvh-120px)] max-w-6xl overflow-y-auto px-5 py-4 sm:px-8 ${menuOpen ? "website-menu-enter" : ""
              }`}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="block rounded px-3 py-3 text-sm font-semibold text-[#393381] transition-colors hover:bg-[#f5f4fa]"
              >
                {t(item.label)}
              </a>
            ))}

            <a
              href="#lien-he"
              onClick={closeMenu}
              className="mt-4 flex min-h-12 items-center justify-center rounded bg-[#393381] px-5 py-3 text-sm font-bold text-white hover:bg-[#29235f]"
            >
              {t("Đặt lịch tư vấn")}
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
