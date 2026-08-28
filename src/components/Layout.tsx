import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Logo from "./Logo";
import { useI18n } from "../i18n/LanguageContext";
import { LANGS, CONTACT } from "../i18n/dict";

export default function Layout() {
  const { t, lang, setLang } = useI18n();
  const loc = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [loc.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/", label: t.nav.home, end: true },
    { to: "/about", label: t.nav.about },
    { to: "/services", label: t.nav.services },
    { to: "/calculator", label: t.nav.calculator },
    { to: "/banks", label: t.nav.banks },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <nav
        className={`fixed top-0 left-0 right-0 z-50 px-5 sm:px-8 md:px-12 py-3.5 sm:py-4 transition-all duration-500 ${
          scrolled || open ? "bg-white/90 backdrop-blur-md shadow-[0_1px_0_rgba(25,25,25,0.06)]" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 group">
            <Logo className="w-6 h-6 text-[#191919] transition-transform duration-500 group-hover:-translate-y-0.5" />
            <span className="font-semibold text-[15px] tracking-tight text-[#191919] hidden sm:block">
              {t.brand.split(" ")[0]}
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-7">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `nav-link text-sm transition-colors duration-200 ${
                    isActive ? "is-active text-[#191919]" : "text-[#191919]/65 hover:text-[#191919]"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center text-[11px] tracking-wide">
              {LANGS.map((l, i) => (
                <button
                  key={l.id}
                  onClick={() => setLang(l.id)}
                  className={`px-1.5 py-1 transition-colors duration-200 ${
                    lang === l.id ? "text-[#191919]" : "text-[#191919]/40 hover:text-[#191919]/70"
                  }`}
                  aria-label={l.native}
                >
                  {l.label}
                  {i < LANGS.length - 1 && <span className="ml-1.5 text-[#191919]/20">/</span>}
                </button>
              ))}
            </div>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[#191919] text-white text-sm font-medium rounded-lg hover:bg-[#191919]/90 transition-colors duration-200 cta-pulse"
            >
              {t.nav.book}
            </Link>

            <button
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              <span
                className={`block w-5 h-px bg-[#191919] transition-transform duration-300 ${open ? "translate-y-[4px] rotate-45" : ""}`}
              />
              <span
                className={`block w-5 h-px bg-[#191919] transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`block w-5 h-px bg-[#191919] transition-transform duration-300 ${open ? "-translate-y-[4px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            open ? "max-h-[420px] opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1 pb-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `px-1 py-2.5 text-base transition-colors duration-200 ${
                    isActive ? "text-[#191919]" : "text-[#191919]/60"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#191919] text-white text-sm font-medium rounded-lg"
            >
              {t.nav.book}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      <main className="pb-20 sm:pb-0">
        <Outlet />
      </main>

      {loc.pathname !== "/contact" && (
        <Link
          to="/contact"
          className="sm:hidden fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-5 py-3 bg-[#191919] text-white text-sm font-medium rounded-lg shadow-lg cta-pulse"
        >
          {t.nav.book}
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}

      <footer className="bg-white border-t border-gray-200 px-5 sm:px-8 md:px-12 py-14">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <Logo className="w-6 h-6 text-[#191919]" />
              <span className="font-semibold text-base tracking-tight text-[#191919]">{t.brand}</span>
            </div>
            <p className="mt-4 text-sm text-[#191919]/60 leading-relaxed max-w-sm">{t.footer.blurb}</p>
            <div className="mt-5 flex flex-col gap-1.5 text-sm">
              <a
                href={`tel:${CONTACT.phone}`}
                className="text-[#191919]/70 hover:text-[#191919] transition-colors duration-200"
              >
                {CONTACT.phoneDisplay}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-[#191919]/70 hover:text-[#191919] transition-colors duration-200"
              >
                {CONTACT.email}
              </a>
            </div>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">{t.nav.services}</p>
            <ul className="mt-4 space-y-2.5">
              {links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-[#191919]/70 hover:text-[#191919] transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">{t.nav.contact}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#191919]/70">
              <li>Praha · Czechia</li>
              <li>
                <a href={CONTACT.whatsapp} className="hover:text-[#191919] transition-colors duration-200">
                  WhatsApp
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#191919] transition-colors duration-200">
                  {t.nav.book}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1280px] mx-auto mt-12 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3 justify-between">
          <p className="text-xs text-[#191919]/40">{t.footer.rights}</p>
          <p className="text-xs text-[#191919]/40">{t.footer.legal}</p>
        </div>
      </footer>
    </div>
  );
}
