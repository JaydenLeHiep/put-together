import { useEffect, useRef, type ReactNode } from "react";

interface WebsiteDisclosureProps {
  id?: string;
  title: string;
  number?: string;
  children: ReactNode;
  className?: string;
}

export default function WebsiteDisclosure({
  id,
  title,
  number,
  children,
  className = "",
}: WebsiteDisclosureProps) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (!id) return;

    let frame: number | undefined;

    function openFromHash() {
      if (window.location.hash !== `#${id}`) return;

      const element = ref.current;
      if (!element) return;

      element.open = true;

      if (frame !== undefined) {
        window.cancelAnimationFrame(frame);
      }

      frame = window.requestAnimationFrame(() => {
        element.scrollIntoView({
          block: "start",
          behavior: "auto",
        });
      });
    }

    openFromHash();

    window.addEventListener("hashchange", openFromHash);

    return () => {
      window.removeEventListener("hashchange", openFromHash);

      if (frame !== undefined) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [id]);

  return (
    <details
      ref={ref}
      id={id}
      className={`website-disclosure group scroll-mt-28 ${className}`}
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-start gap-3 rounded-sm text-sm font-bold leading-7 text-[#393381] [&::-webkit-details-marker]:hidden">
        {number && (
          <span className="shrink-0 tabular-nums text-[#6b629b]">
            {number}
          </span>
        )}

        <span className="min-w-0 flex-1">{title}</span>

        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="website-disclosure-icon mt-1 h-5 w-5 shrink-0"
        >
          <path d="m5 7.5 5 5 5-5" />
        </svg>
      </summary>

      <div className="website-disclosure-content pt-3">
        {children}
      </div>
    </details>
  );
}