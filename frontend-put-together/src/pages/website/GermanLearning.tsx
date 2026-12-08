import { useWebsiteI18n } from "./i18n";
import { useRef } from "react";
import { useWebsiteScroll } from "./components/useWebsiteScroll";

import WebsiteNavbar from "./components/WebsiteNavbar";
import WebsiteHero from "./components/WebsiteHero";
import WebsiteProgramCards from "./components/WebsiteProgramCards";
import WebsiteLevelSection from "./components/WebsiteLevelSection";
import WebsiteJourney from "./components/WebsiteJourney";
import WebsiteLocations from "./components/WebsiteLocations";
import WebsiteGallery from "./components/WebsiteGallery";
import WebsiteServiceSection from "./components/WebsiteServiceSection";
import WebsiteNewsSection from "./components/WebsiteNewsSection";
import WebsiteIntro from "./components/WebsiteIntro";
import WebsiteContact from "./components/WebsiteContact";
import WebsiteFooter from "./components/WebsiteFooter";
import WebsiteFooterDetails from "./components/WebsiteFooterDetails";

import {
  CLASSROOM_PHOTOS,
  CULTURE_PHOTOS,
  GERMANY_PHOTOS,
  LIFE_PHOTOS,
} from "./components/Constants";

import "./components/website-animations.css";

export default function GermanLearningWebsite() {
  const { language, t } = useWebsiteI18n();

  const websiteRef = useRef<HTMLDivElement>(null);

  useWebsiteScroll(websiteRef);

  return (
    <div
      ref={websiteRef}
      lang={language}
      className="lila-website min-h-screen bg-white font-sans text-[#211e35]
                 [&_a:focus-visible]:outline
                 [&_a:focus-visible]:outline-2
                 [&_a:focus-visible]:outline-offset-4
                 [&_a:focus-visible]:outline-[#8276d1]"
    >
      <a
        href="#website-main"
        className="sr-only z-[100] bg-white p-4 text-[#393381]
                   focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t("Đi đến nội dung chính")}
      </a>

      <WebsiteNavbar />

      <main id="website-main">
        <WebsiteHero />

        <WebsiteProgramCards />
        <WebsiteLevelSection />
        <WebsiteJourney />
        <WebsiteLocations />

        <WebsiteGallery
          id="bad-hersfeld"
          eyebrow="Cơ sở tại Đức"
          title="LILA Bad Hersfeld"
          description="Học tiếng Đức ngay tại Đức – vừa học vừa làm quen với cuộc sống hằng ngày."
          photos={GERMANY_PHOTOS}
          muted
        />

        <WebsiteGallery
          id="hai-phong"
          title="Một buổi học ở LILA Hải Phòng"
          description="Học theo giáo trình, luyện nói theo nhóm và thực hành cùng giáo viên."
          photos={CLASSROOM_PHOTOS}
          mosaic
        />

        <WebsiteGallery
          id="cuoc-song"
          title="Học tiếng – và sống ở Đức"
          description="Ngoài giờ học, học viên làm quen với nghề, với con người và cuộc sống hằng ngày."
          photos={LIFE_PHOTOS}
          muted
        />

        <WebsiteGallery
          id="van-hoa"
          title="Kết nối văn hóa Việt – Đức"
          description="Những ngày hội và buổi giao lưu giúp việc học ngôn ngữ gắn với trải nghiệm thực tế."
          photos={CULTURE_PHOTOS}
        />

        <WebsiteServiceSection />
        <WebsiteNewsSection />
        <WebsiteIntro />
        <WebsiteContact />
        <WebsiteFooterDetails />
      </main>

      <WebsiteFooter />
    </div>
  );
}