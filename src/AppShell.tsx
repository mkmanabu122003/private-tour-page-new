import AppRoutes from "./AppRoutes";
import ScrollToTop from "./components/ScrollToTop";
import HtmlLang from "./components/HtmlLang";

/**
 * Everything inside the router, shared by the browser (App.tsx) and the
 * prerender (entry-server.tsx). Both sides must render the same tree here:
 * React's useId values depend on tree shape, so an extra sibling on only one
 * side gives server and client different ids (e.g. Radix aria-controls).
 */
const AppShell = () => (
  <>
    <ScrollToTop />
    <HtmlLang />
    <AppRoutes />
  </>
);

export default AppShell;
