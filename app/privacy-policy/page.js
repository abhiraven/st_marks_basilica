import { buildSocialMeta, pageAlternates, breadcrumbJsonLd, stripHtml, SITE_URL, SITE_NAME } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Eyebrow from "@/components/Eyebrow";
import { getPrivacyContent } from "@/lib/privacy-content";

export const dynamic = "force-static";
export const revalidate = 86400; // admin saves purge instantly; this is only a daily safety refresh

export async function generateMetadata() {
  const { seo } = await getPrivacyContent();
  return {
    title: seo.title,
    description: seo.description,
    alternates: pageAlternates("/privacy-policy"),
    robots: seo.noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function PrivacyPolicyPage() {
  const { hero, effectiveDate, intro, policy } = await getPrivacyContent();

  return (
    <div className="bg-white">
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <Eyebrow>{hero.eyebrow}</Eyebrow>
        <h1 className="mt-4 font-display text-4xl font-bold text-basilica-marbleBlack">{hero.title}</h1>
        <p className="mt-2 text-basilica-marbleBlack/70">{hero.subtitle}</p>
        {effectiveDate && (
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-basilica-marbleBlack/75">
            Effective Date: {effectiveDate}
          </p>
        )}

        {intro && (
          <p className="mt-8 text-basilica-marbleBlack/80 leading-relaxed">{intro}</p>
        )}

        <div
          className="mt-8 prose-content text-basilica-marbleBlack/90"
          dangerouslySetInnerHTML={{ __html: policy }}
        />
      </section>
    </div>
  );
}
