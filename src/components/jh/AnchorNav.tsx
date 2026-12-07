import { useEffect, useState } from "react";

export interface AnchorItem {
  id: string;
  label: string;
  count?: number;
}

interface AnchorNavProps {
  items: AnchorItem[];
  label: string;
}

/** Sticky in-page section links. Targets need the `jh-anchor-target` class. */
export const AnchorNav = ({ items, label }: AnchorNavProps) => {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -60% 0px" },
    );
    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="jh-anchors" aria-label={label}>
      <div className="jh-container">
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined}>
                {item.label}
                {item.count != null && <span className="jh-anchors__count">{item.count}</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
