import { useEffect, useRef } from "react";

type AboutPhotoProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  caption?: string;
};

/** A clipped photo whose small scroll offset never moves surrounding copy. */
export function AboutPhoto({ src, alt, className = "aspect-[4/3]", priority = false, caption }: AboutPhotoProps) {
  const frame = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const element = frame.current;
    const photo = image.current;
    if (!element || !photo) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let pending = 0;
    const update = () => {
      pending = 0;
      if (motion.matches) {
        photo.style.transform = "none";
        return;
      }
      if (!visible) return;
      const bounds = element.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (window.innerHeight / 2 - bounds.top - bounds.height / 2) / ((window.innerHeight + bounds.height) / 2)));
      photo.style.transform = `translate3d(0, ${progress * 5}%, 0)`;
    };
    const schedule = () => { if (!pending) pending = requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      schedule();
    });
    observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  return <figure className={caption ? "w-full" : "h-full w-full"}>
    <div ref={frame} className={`relative overflow-hidden ${className}`} data-about-photo>
      <img ref={image} src={src} alt={alt} width={1920} height={1024} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className="absolute -top-[8%] left-0 h-[116%] w-full object-cover motion-safe:will-change-transform" />
    </div>
  </figure>;
}