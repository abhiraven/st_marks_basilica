
import SmartImage from "@/components/SmartImage";
import Link from "next/link";
import AffiliateLink from "@/components/AffiliateLink";
import JsonLd from "@/components/JsonLd";
import { getHomeContent } from "@/lib/home-content";
import { normalizeExternalUrl } from "@/lib/url";
import { buildSocialMeta } from "@/lib/seo";

// Spanish homepage (/es). Tour cards come from the same saved homepage content as the
// English page (titles stay as listed by the booking partner); the rest is Spanish copy.
export const dynamic = "force-static";
export const revalidate = 86400;

const TITLE = "Entradas Basílica de San Marcos 2026: Precios y Tours";
const DESCRIPTION = "Compara entradas a la Basílica de San Marcos de Venecia: acceso rápido, visitas guiadas y combinados con el Palacio Ducal. Precios y cómo reservar online.";
const FACTS = ["La basílica está en la Plaza de San Marcos, en el centro de Venecia.", "La Pala d'Oro, el Museo y la Loggia de los caballos se pagan aparte.", "Se exige ropa adecuada: hombros y rodillas cubiertos.", "No se permiten mochilas grandes; se dejan en la consigna cercana.", "Los horarios cambian con las celebraciones religiosas: consulta la web oficial antes de ir."];
const FAQ = [{"q": "¿Hace falta reservar la entrada?", "a": "No es obligatorio, pero reservar una hora de entrada evita buena parte de la cola, sobre todo de abril a octubre."}, {"q": "¿Cuánto dura la visita?", "a": "La visita básica dura unos 30–45 minutos. Con visita guiada, Pala d'Oro y museo, calcula 1–1,5 horas."}, {"q": "¿Hay código de vestimenta?", "a": "Sí. Hombros y rodillas deben ir cubiertos para entrar."}, {"q": "¿Esta web es la oficial?", "a": "No. Somos una guía independiente. La web oficial es basilicasanmarco.it."}];

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...buildSocialMeta({ title: TITLE, description: DESCRIPTION, path: "/es" }),
  alternates: { canonical: "/es", languages: { en: "/", es: "/es", "x-default": "/" } },
};

export default async function SpanishHomePage() {
  const content = await getHomeContent();
  const items = ((content).tours || []).filter((t) => t?.url);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: "es",
    mainEntity: FAQ.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };

  return (
    <div lang="es" className="bg-white">
      <JsonLd data={faqJsonLd} />
      <section className="bg-neutral-50">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-900">Guía independiente · Reserva online</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl">Entradas y visitas guiadas a la Basílica de San Marcos</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-900">Compara las entradas a la Basílica de San Marcos de Venecia: acceso con hora reservada, visitas guiadas y combinados con el Palacio Ducal. Somos una guía independiente; la reserva se hace con nuestro socio GetYourGuide.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#opciones" className="inline-flex items-center rounded-full px-6 py-3 text-sm font-bold shadow bg-neutral-900 text-white hover:bg-neutral-700">Ver opciones y precios</a>
            <Link href="/" hrefLang="en" className="inline-flex items-center rounded-full border border-current px-6 py-3 text-sm font-semibold text-neutral-900">English version</Link>
          </div>
        </div>
      </section>

      <section id="opciones" className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h2 className="font-display text-2xl font-bold text-neutral-900">Compara las opciones</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <div key={t.id || t.title} className="flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
              {t.image ? (
                <div className="relative h-40 w-full">
                  <SmartImage src={t.image} alt={t.imageAlt || t.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-bold leading-snug text-neutral-900">{t.title}</h3>
                {t.rating ? <p className="mt-1 text-sm text-neutral-900">★ {t.rating}{t.reviews ? ` (${Number(String(t.reviews).replace(/[^0-9]/g, "")).toLocaleString("es-ES")} opiniones)` : ""}</p> : null}
                <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-neutral-900">Precio desde</div>
                    <div className="font-display text-xl font-bold text-neutral-900">{t.price}</div>
                  </div>
                  <AffiliateLink href={normalizeExternalUrl(t.url)} placement="es-card" product={t.id} className="inline-flex items-center rounded-full px-4 py-2 text-sm font-bold shadow bg-neutral-900 text-white hover:bg-neutral-700">
                    Ver disponibilidad
                  </AffiliateLink>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-neutral-900">Los precios los fija nuestro socio de reservas y pueden cambiar. Enlaces de afiliado: podemos recibir una comisión sin coste extra para ti.</p>
      </section>

      <section className="bg-neutral-50">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-neutral-900">Información práctica</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-neutral-900">
            {FACTS.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <p className="mt-4 text-sm"><a href="https://www.basilicasanmarco.it/" target="_blank" rel="noopener noreferrer" className="underline">Consulta los horarios oficiales de la basílica</a>.</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <h2 className="font-display text-2xl font-bold text-neutral-900">Preguntas frecuentes</h2>
        <div className="mt-4 divide-y divide-black/10">
          {FAQ.map((i) => (
            <div key={i.q} className="py-4">
              <h3 className="font-semibold text-neutral-900">{i.q}</h3>
              <p className="mt-1 text-base text-neutral-900">{i.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-neutral-900">
          Más guías (en inglés): <Link href="/blog" className="underline">blog</Link>.
        </p>
      </section>
    </div>
  );
}
