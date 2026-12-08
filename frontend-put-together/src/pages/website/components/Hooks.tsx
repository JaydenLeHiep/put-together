import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  distance?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  distance = 24,
  duration = 700,
  once = false,
  className = "",
}: RevealProps) {
  const boundaryRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentBoundary = boundaryRef.current;
    const currentAnimation = animationRef.current;

    if (!currentBoundary || !currentAnimation) return;

    const boundary: HTMLDivElement = currentBoundary;
    const element: HTMLDivElement = currentAnimation;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (
      motionPreference.matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.dataset.reveal = "visible";

            if (once) {
              observer.disconnect();
            }
          } else if (!once) {
            element.dataset.reveal = "pending";
          }
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -24px 0px",
      },
    );

    function handleMotionChange() {
      if (motionPreference.matches) {
        element.dataset.reveal = "visible";
        observer.disconnect();
      }
    }

    element.dataset.reveal = "pending";

    // Theo dõi wrapper đứng yên, không theo dõi phần đang chuyển động.
    observer.observe(boundary);

    motionPreference.addEventListener(
      "change",
      handleMotionChange,
    );

    return () => {
      observer.disconnect();

      motionPreference.removeEventListener(
        "change",
        handleMotionChange,
      );

      delete element.dataset.reveal;
    };
  }, [once]);

  const safeDistance = Math.min(Math.max(distance, 0), 40);

  const style = {
    "--reveal-delay": `${Math.min(Math.max(delay, 0), 300)}ms`,
    "--reveal-duration": `${Math.min(Math.max(duration, 200), 1000)}ms`,

    "--reveal-x":
      direction === "left"
        ? `${-safeDistance}px`
        : direction === "right"
          ? `${safeDistance}px`
          : "0px",

    "--reveal-y":
      direction === "up" ? `${safeDistance}px` : "0px",
  } as CSSProperties;

  return (
    <div
      ref={boundaryRef}
      className={`min-w-0 ${className}`}
    >
      <div
        ref={animationRef}
        className="website-reveal h-full"
        style={style}
      >
        {children}
      </div>
    </div>
  );
}