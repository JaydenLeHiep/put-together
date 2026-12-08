import { useWebsiteI18n } from "../i18n";
import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { CONTACT } from "./Constants";

const LOCATIONS = {
  haiPhong: {
    city: "Hải Phòng",
    address: "2A/251 Phương Lưu 2, Đông Hải 1, Hải Phòng, Việt Nam",
  },
  badHersfeld: {
    city: "Bad Hersfeld",
    address: CONTACT.address,
  },
};

type LocationId = keyof typeof LOCATIONS;

export default function WebsiteFooterDetails() {
  const { t } = useWebsiteI18n();

  const [locationId, setLocationId] = useState<LocationId>("haiPhong");
  const location = LOCATIONS[locationId];
  const address = encodeURIComponent(location.address);

  const mapUrl = `https://www.google.com/maps?q=${address}&output=embed`;
  const directionsUrl =
    `https://www.google.com/maps/dir/?api=1&destination=${address}`;

  return (
    <div className="bg-[#f7f6fb]">
      <section
        aria-labelledby="lila-map-title"
        className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-stretch">
          <div className="rounded-2xl border border-[#e8e6f0] bg-white p-6 shadow-sm sm:p-8">
            <h2
              id="lila-map-title"
              className="text-2xl font-extrabold tracking-tight text-[#211c57]"
            >
              {t("Địa chỉ các cơ sở")}
            </h2>

            <div
              role="group"
              aria-label={t("Chọn cơ sở trên bản đồ")}
              className="mt-5 grid gap-2"
            >
              {(Object.keys(LOCATIONS) as LocationId[]).map((id) => {
                const branch = LOCATIONS[id];
                const selected = id === locationId;

                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setLocationId(id)}
                    className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#393381] ${
                      selected
                        ? "border-[#393381] bg-[#f0eef9]"
                        : "border-[#e8e6f0] hover:bg-[#f7f6fb]"
                    }`}
                  >
                    <MapPin
                      aria-hidden="true"
                      size={18}
                      className="mt-0.5 shrink-0 text-[#393381]"
                    />
                    <span>
                      <span className="block text-sm font-bold text-[#211c57]">
                        {branch.city}
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-[#514d62]">
                        {branch.address}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-3 py-2">
              <span className="text-sm font-bold text-[#211c57]">Leipzig</span>
              <span className="rounded-full bg-[#fff3ce] px-3 py-1 text-xs font-semibold text-[#674700]">
                {t("Sắp khai trương")}
              </span>
            </div>

            <address className="mt-4 space-y-3 border-t border-[#e8e6f0] pt-5 text-sm not-italic">
              <a
                href="tel:+84972966081"
                className="flex items-center gap-3 text-[#393381] hover:underline"
              >
                <Phone aria-hidden="true" size={17} className="shrink-0" />
                <span>+84 97 296 60 81 <span className="text-[#514d62]">· Hải Phòng</span></span>
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-3 break-all text-[#393381] hover:underline"
              >
                <Mail aria-hidden="true" size={17} className="shrink-0" />
                {CONTACT.email}
              </a>
            </address>
          </div>

          <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e8e6f0] bg-white shadow-sm">
            <iframe
              key={locationId}
              title={t("Bản đồ LILA {location}", { location: location.city })}
              src={mapUrl}
              loading="lazy"
              allowFullScreen
              className="block min-h-[300px] w-full flex-1 border-0"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e8e6f0] px-5 py-4">
              <span className="text-sm font-bold text-[#211c57]">
                LILA {location.city}
              </span>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#393381] hover:underline"
              >
                {t("Chỉ đường")}
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}