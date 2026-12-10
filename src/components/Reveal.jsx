import { useEffect, useRef, useState } from "react";

const VARIANT_HIDDEN = {
  up: "translate-y-12 opacity-0",
  left: "-translate-x-12 opacity-0",
  right: "translate-x-12 opacity-0",
  scale: "scale-95 translate-y-8 opacity-0",
};

const VARIANT_VISIBLE = "translate-x-0 translate-y-0 scale-100 opacity-100";

export default function Reveal({
  children,
  delay = 0,
  variant = "up",
  className = "",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? VARIANT_VISIBLE : VARIANT_HIDDEN[variant] || VARIANT_HIDDEN.up
      } ${className}`}
    >
      {children}
    </div>
  );
}