import type { ReactNode } from "react";
import "@/styles/jh-base.css";
import "@/styles/jh-pages.css";

/** Scope wrapper for sub-pages in the "Juice" design. */
export const JhPage = ({ children }: { children: ReactNode }) => <div className="jh">{children}</div>;
