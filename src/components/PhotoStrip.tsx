import Image from "next/image";

const FRAMES = [
  { src: "/photos/ali-night.webp", w: 611, h: 764, alt: "Ahammad Ali (aLi) at night, dressed in black" },
  { src: "/photos/ali-kurta.webp", w: 720, h: 900, alt: "Ahammad Ali (aLi) in a blue kurta on a motorbike" },
  { src: "/photos/ali-argentina.webp", w: 720, h: 900, alt: "Ahammad Ali (aLi) in an Argentina number 10 jersey and scarf" },
  { src: "/photos/ali-denim.webp", w: 720, h: 900, alt: "Ahammad Ali (aLi) in a denim jacket" },
];

/**
 * "Off screen": real photos of Ali on a film contact strip. Frames open from a clip as they enter,
 * the strip drifts sideways with scroll, and each frame warms from a cool grade to full colour on hover.
 */
export function PhotoStrip() {
  return (
    <section aria-labelledby="frames" className="frames relative overflow-hidden border-t border-line py-24 sm:py-28">
      <div className="container-x flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[0.78rem] uppercase tracking-[0.08em] text-accent">Off screen</p>
          <h2 id="frames" className="t-h2 mt-3 text-text" data-split>
            The person behind the systems
            <span className="node" aria-hidden="true" />
          </h2>
        </div>
        <p className="max-w-sm text-[0.95rem] leading-7 text-text-2">Real photos, no filters on the face. Just a colour grade to match the site.</p>
      </div>

      <div className="frames-rail mt-14" data-strip>
        <div className="frames-track">
          {FRAMES.map((f, i) => (
            <figure key={f.src} className="frame" data-frame style={{ ["--r" as string]: `${[-2.5, 1.5, -1, 2][i]}deg` }}>
              <div className="frame-sprockets" aria-hidden="true" />
              <div className="frame-img">
                <Image src={f.src} alt={f.alt} width={f.w} height={f.h} sizes="(min-width: 1024px) 22rem, 70vw" className="h-full w-full object-cover" />
              </div>
              <figcaption className="frame-cap" aria-hidden="true">
                <span>AHAMMAD ALI</span>
                <span>{String(i + 1).padStart(2, "0")}A</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
