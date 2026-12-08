import { useWebsiteI18n } from "../i18n";
import type { WebsitePhoto } from "./Constants";
import { Reveal } from "./Hooks";
import WebsiteCaption from "./WebsiteCaption";
import WebsiteSection from "./WebsiteSection";

interface WebsiteGalleryProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description: string;
  photos: WebsitePhoto[];
  muted?: boolean;
  mosaic?: boolean;
}

export default function WebsiteGallery({
  id,
  eyebrow,
  title,
  description,
  photos,
  muted = false,
  mosaic = false,
}: WebsiteGalleryProps) {
  const { t } = useWebsiteI18n();

  return (
    <WebsiteSection
      id={id}
      eyebrow={eyebrow}
      title={title}
      description={description}
      muted={muted}
    >
      <div
        className={
          mosaic
            ? "grid gap-4 sm:grid-cols-2 lg:auto-rows-[190px] lg:grid-cols-4"
            : "grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
        }
      >
        {photos.map((photo, index) => (
          <Reveal
            key={photo.src}
            direction={
              mosaic
                ? index === 0
                  ? "left"
                  : "up"
                : index % 3 === 0
                  ? "left"
                  : index % 3 === 2
                    ? "right"
                    : "up"
            }
            distance={mosaic && index === 0 ? 28 : 22}
            duration={750}
            delay={
              mosaic
                ? index === 0
                  ? 0
                  : ((index - 1) % 2) * 80
                : (index % 3) * 65
            }
            className={
              mosaic && index === 0
                ? "min-w-0 lg:col-span-2 lg:row-span-2"
                : "min-w-0"
            }
          >
            {mosaic ? (
              <figure className="website-photo relative aspect-[4/3] overflow-hidden rounded-lg lg:aspect-auto lg:h-full">
                <img
                  src={photo.src}
                  alt={t(photo.alt)}
                  loading="lazy"
                  decoding="async"
                  width={1000}
                  height={750}
                  className="website-photo-image h-full w-full object-cover"
                />

                <WebsiteCaption title={photo.caption} overlay />
              </figure>
            ) : (
              <figure className="website-photo">
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={photo.src}
                    alt={t(photo.alt)}
                    loading="lazy"
                    decoding="async"
                    width={1000}
                    height={750}
                    className="website-photo-image aspect-[4/3] w-full object-cover"
                  />
                </div>

                <WebsiteCaption title={photo.caption} />
              </figure>
            )}
          </Reveal>
        ))}
      </div>
    </WebsiteSection>
  );
}