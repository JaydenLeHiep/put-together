import { useEffect, type RefObject } from "react";

export function useWebsiteScroll(
  rootRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    const current = rootRef.current;

    if (!current) return;

    // Biến này luôn là HTMLDivElement, kể cả trong các hàm bên dưới.
    const root: HTMLDivElement = current;

    let firstFrame: number | undefined;
    let secondFrame: number | undefined;

    function cancelScheduledScroll() {
      if (firstFrame !== undefined) {
        window.cancelAnimationFrame(firstFrame);
        firstFrame = undefined;
      }

      if (secondFrame !== undefined) {
        window.cancelAnimationFrame(secondFrame);
        secondFrame = undefined;
      }
    }

    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");

      if (!anchor || !root.contains(anchor)) return;

      if (
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      ) {
        return;
      }

      const scrollToTop = anchor.hasAttribute("data-scroll-top");
      const href = anchor.getAttribute("href") ?? "";

      if (!scrollToTop && !href.startsWith("#")) return;

      // Giữ hành vi mặc định của liên kết hỗ trợ truy cập.
      if (href === "#website-main") return;

      let target: HTMLElement | null = null;

      if (!scrollToTop) {
        let id: string;

        try {
          id = decodeURIComponent(href.slice(1));
        } catch {
          return;
        }

        if (!id) return;

        target = document.getElementById(id);

        if (!target || !root.contains(target)) return;
      }

      event.preventDefault();
      cancelScheduledScroll();

      // Mở nội dung đóng và hiển thị wrapper của vị trí đích.
      let ancestor: HTMLElement | null = target;

      while (ancestor && ancestor !== root) {
        if (ancestor instanceof HTMLDetailsElement) {
          ancestor.open = true;
        }

        if (ancestor.dataset.reveal === "pending") {
          ancestor.dataset.reveal = "visible";
        }

        ancestor = ancestor.parentElement;
      }

      const nextUrl =
        window.location.pathname +
        window.location.search +
        (scrollToTop ? "" : href);

      window.history.replaceState(
        window.history.state,
        "",
        nextUrl,
      );

      // Chờ menu mobile đóng trước khi đo vị trí.
      firstFrame = window.requestAnimationFrame(() => {
        secondFrame = window.requestAnimationFrame(() => {
          if (!root.isConnected) return;

          const header = root.querySelector<HTMLElement>(
            "[data-website-header]",
          );

          const headerHeight =
            header?.getBoundingClientRect().height ?? 80;

          const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;

          if (scrollToTop) {
            window.scrollTo({
              top: 0,
              behavior: reducedMotion ? "auto" : "smooth",
            });

            return;
          }

          if (!target || !target.isConnected) return;

          const top = Math.max(
            0,
            target.getBoundingClientRect().top +
              window.scrollY -
              headerHeight -
              16,
          );

          window.scrollTo({
            top,
            behavior: reducedMotion ? "auto" : "smooth",
          });
        });
      });
    }

    function updateHeader() {
      const header = root.querySelector<HTMLElement>(
        "[data-website-header]",
      );

      if (header) {
        header.dataset.scrolled =
          window.scrollY > 24 ? "true" : "false";
      }
    }

    updateHeader();

    root.addEventListener("click", handleClick);

    window.addEventListener("scroll", updateHeader, {
      passive: true,
    });

    return () => {
      cancelScheduledScroll();

      root.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", updateHeader);
    };
  }, [rootRef]);
}