import { useWebsiteI18n } from "../i18n";
interface WebsiteCaptionProps {
  title: string;
  description?: string;
  overlay?: boolean;
}

export default function WebsiteCaption({
  title,
  description,
  overlay = false,
}: WebsiteCaptionProps) {
  const { t } = useWebsiteI18n();

  if (overlay) {
    return (
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pb-4 pt-12">
        <p className="max-w-[48ch] text-[13px] font-medium leading-6 text-white">
          {t(title)}
        </p>

        {description && (
          <p className="mt-1 text-xs leading-5 text-white/85">
            {t(description)}
          </p>
        )}
      </figcaption>
    );
  }

  return (
    <figcaption className="flex items-start gap-3 pt-3.5">
      <span
        aria-hidden="true"
        className="mt-[10px] h-px w-5 shrink-0 bg-[#8276b5]"
      />

      <div className="min-w-0 max-w-[65ch]">
        <p className="text-[13px] font-medium leading-6 text-[#514d65]">
          {t(title)}
        </p>

        {description && (
          <p className="mt-1 text-[13px] leading-6 text-[#6b677c]">
            {t(description)}
          </p>
        )}
      </div>
    </figcaption>
  );
}