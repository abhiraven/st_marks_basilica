import { buildSocialMeta, pageAlternates, breadcrumbJsonLd, stripHtml, SITE_URL, SITE_NAME } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Image from "next/image";
import Eyebrow from "@/components/Eyebrow";
import { getAboutContent } from "@/lib/about-content";
import { img } from "@/lib/images";

export const dynamic = "force-static";
export const revalidate = 86400; // admin saves purge instantly; this is only a daily safety refresh

export async function generateMetadata() {
  const { seo } = await getAboutContent();
  return {
    title: seo.title,
    description: seo.description,
    alternates: pageAlternates("/about"),
    robots: seo.noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function AboutPage() {
  const { hero, images, story } = await getAboutContent();

  return (
    <div className="bg-white">
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <Eyebrow>{hero.eyebrow}</Eyebrow>
      <h1 className="mt-4 font-display text-4xl font-bold text-basilica-marbleBlack">{hero.title}</h1>
      <p className="mt-2 text-basilica-marbleBlack/70 max-w-2xl">{hero.subtitle}</p>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {images.map((image, i) => (
          <div key={i} className="relative h-56 w-full overflow-hidden rounded-2xl">
            <Image
              src={image.src || img("gatehouses", 800)}
              alt={image.alt}
              fill
              sizes="(min-width: 640px) 33vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div
        className="mt-10 max-w-4xl prose-content text-basilica-marbleBlack/90"
        dangerouslySetInnerHTML={{ __html: story }}
      />
    </section>
    </div>
  );
}
