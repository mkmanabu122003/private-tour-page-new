import { useLocation } from "react-router-dom";
import { htmlLangForPath } from "@/lib/htmlLang";

/**
 * Language of the current blog page, taken from the route (/es/... = Spanish).
 * Shared blog components use it as their default so a Spanish article never
 * shows English labels or links when a page forgets to pass `lang`.
 */
export const useBlogLang = (): "en" | "es" => htmlLangForPath(useLocation().pathname);
