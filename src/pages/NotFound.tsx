import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { Arrow } from "@/components/jh/Arrow";
import "@/styles/jh-contact.css";

const copy = {
  en: {
    metaTitle: "Page not found | Tanuki Tabi Travel",
    eyebrow: "Page not found",
    sub: "Sorry, this page doesn't exist or has moved. Try one of these instead.",
    tours: { label: "View all tours", to: "/tours" },
    blog: { label: "Read the blog", to: "/blog" },
    contact: { label: "Send an inquiry", to: "/contact" },
  },
  es: {
    metaTitle: "Página no encontrada | Tanuki Tabi Travel",
    eyebrow: "Página no encontrada",
    sub: "Lo sentimos, esta página no existe o cambió de dirección. Prueba con alguna de estas.",
    tours: { label: "Ver todos los tours", to: "/es/tours" },
    blog: { label: "Leer el blog", to: "/es/blog" },
    contact: { label: "Enviar una consulta", to: "/es/contact" },
  },
};

const NotFound = () => {
  const location = useLocation();
  const isEs = location.pathname === "/es" || location.pathname.startsWith("/es/");
  const t = isEs ? copy.es : copy.en;

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <Helmet>
        <title>{t.metaTitle}</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <JhPage>
        <PageHero
          crumbs={[]}
          crumbsLabel={isEs ? "Ruta de navegación" : undefined}
          eyebrow={t.eyebrow}
          title={<span className="jh-contact-404">404</span>}
          sub={t.sub}
        />

        <section className="jh-sec">
          <div className="jh-container">
            <div className="jh-contact-links">
              <Link to={t.tours.to} className="jh-pill jh-pill--dark">
                {t.tours.label}
                <Arrow />
              </Link>
              <Link to={t.blog.to} className="jh-gold-link">
                {t.blog.label}
              </Link>
              <Link to={t.contact.to} className="jh-gold-link">
                {t.contact.label}
              </Link>
            </div>
          </div>
        </section>
      </JhPage>
    </Layout>
  );
};

export default NotFound;
