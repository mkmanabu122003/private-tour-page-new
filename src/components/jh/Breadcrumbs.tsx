import { Link } from "react-router-dom";

export interface Crumb {
  name: string;
  /** Omit for the current page. */
  path?: string;
}

interface BreadcrumbsProps {
  items: Crumb[];
  label?: string;
}

/**
 * Visible breadcrumb trail. Pass the same `items` to `<SEO breadcrumbs>` so the
 * BreadcrumbList JSON-LD always matches what readers see.
 */
export const Breadcrumbs = ({ items, label = "Breadcrumb" }: BreadcrumbsProps) => (
  <nav aria-label={label}>
    <ol className="jh-crumbs">
      {items.map((item) => (
        <li key={item.name}>
          {item.path ? (
            <Link to={item.path}>{item.name}</Link>
          ) : (
            <span aria-current="page">{item.name}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);
