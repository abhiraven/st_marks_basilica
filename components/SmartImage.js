import Image from "next/image";

// Uses the optimiser (resized, AVIF/WebP, lazy) for hosts allowed in next.config.mjs
// and falls back to a plain <img> for anything else, so an admin pasting an unusual
// image URL can never crash a page.
const OPTIMIZABLE = /^https:\/\/(?:[a-z0-9-]+\.public\.blob\.vercel-storage\.com|images\.unsplash\.com)\//i;

export default function SmartImage({ src, alt = "", width = 800, height = 450, sizes, priority = false, quality = 70, className, fill = false, ...rest }) {
  if (!src) return null;
  if (!OPTIMIZABLE.test(String(src))) {
    // eslint-disable-next-line @next/next/no-img-element
    const style = fill ? { position: "absolute", inset: 0, width: "100%", height: "100%" } : undefined;
    return <img src={src} alt={alt} className={className} style={style} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" {...rest} />;
  }
  if (fill) {
    return <Image src={src} alt={alt} fill sizes={sizes || "100vw"} priority={priority} quality={quality} className={className} {...rest} />;
  }
  return (
    <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} quality={quality} className={className} {...rest} />
  );
}
