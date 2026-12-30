import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { listGalleryItems } from "@/lib/gallery";
import GalleryGrid from "@/components/GalleryGrid";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { site } from "@/site.config";
import type { GalleryItem } from "@/types/gallery";

// Re-check the gallery at most once a minute so new uploads appear quickly
// without hitting the database on every single page view.
export const revalidate = 60;

const TITLE = "OTL Woodwork — Custom Woodworking";
const DESCRIPTION =
  "Hand-built cutting boards, furniture, signs, and home decor. Custom woodwork made to order.";

/**
 * The link-preview thumbnail is the brand mark, not a piece of work — a
 * shared link should look the same every time rather than changing with the
 * newest gallery upload.
 *
 * To change it, replace public/og-image.png. Keep it 1200x630; that is the
 * shape every social platform crops toward.
 */
const OG_IMAGE = "/og-image.png";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "OTL Woodwork",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "OTL Woodwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default async function HomePage() {
  let items: GalleryItem[] = [];
  try {
    items = await listGalleryItems();
  } catch (err) {
    // A storage hiccup should never take the whole landing page down
    console.error("Could not load gallery items", err);
  }

  return (
    <>
      <SiteHeader overlay />

      <main>
        {/* ---------- Hero ---------- */}
        <div className="panel-wrap">
          <section className="panel home-hero">
            <Image
              src={site.hero.image}
              alt={site.hero.imageAlt}
              fill
              sizes="100vw"
              style={{ objectFit: "cover", objectPosition: "78% 30%" }}
              preload
            />
            <div className="glass home-hero-panel">
              <h1>{site.hero.heading}</h1>
              <div className="home-hero-copy">
                <p>{site.hero.subheading}</p>
                <a href="#gallery" className="btn btn-solid">
                  {site.hero.primaryCta}
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* ---------- What I build ---------- */}
        <section id="work" className="section">
          <div className="container">
            <div className="section-head">
              <h2>{site.work.heading}</h2>
              <p>{site.work.sub}</p>
            </div>
            <div className="make-grid">
              {site.work.items.map((item) => (
                <article key={item.title} className="make-card">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 60vw"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="glass make-label">
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Gallery ---------- */}
        <section id="gallery" className="section">
          <div className="container">
            <div className="section-head">
              <h2>{site.gallery.heading}</h2>
              <p>{site.gallery.sub}</p>
            </div>
            <GalleryGrid items={items} />
          </div>
        </section>

        {/* ---------- Process ---------- */}
        <section id="process" className="section">
          <div className="panel-wrap">
            <div className="panel process-panel">
              <Image
                src="/images/walnut-grain.jpg"
                alt=""
                fill
                sizes="100vw"
                style={{ objectFit: "cover" }}
              />
              <div className="section-head">
                <h2>{site.process.heading}</h2>
                <p>{site.process.sub}</p>
              </div>
              <div className="process-grid">
                {site.process.steps.map((step, i) => (
                  <div key={step.title} className="glass process-step">
                    <h3>
                      {i + 1}. {step.title}
                    </h3>
                    <p>{step.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="section">
          <div className="container contact-row">
            <div>
              <h2>{site.contact.heading}</h2>
              <p className="lede">{site.contact.sub}</p>
            </div>
            <div className="contact-actions">
              <Link href="/custom" className="btn btn-solid">
                Start a Project
              </Link>
              <a href={`mailto:${site.email}`} className="email">
                {site.email}
              </a>
              {(site.phone || site.instagram || site.location) && (
                <p className="contact-meta">
                  {site.phone && (
                    <>
                      <a href={`tel:${site.phone.replace(/[^0-9+]/g, "")}`}>
                        {site.phone}
                      </a>
                      <br />
                    </>
                  )}
                  {site.instagram && (
                    <>
                      {site.instagram}
                      <br />
                    </>
                  )}
                  {site.location}
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
