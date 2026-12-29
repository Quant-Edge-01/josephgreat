import Link from "next/link";
import FilmPlayer from "@/components/FilmPlayer";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, webPageSchema } from "@/lib/seo";
import "../studio-pages.css";

const title = "Videos | Joseph The Great";
const description = "Experimental films from Joseph The Great. If you want something in this style, we can make it for your brand.";
export const metadata = pageMetadata(title, description, "/videos", "/films/boots-poster.webp");

export default function VideosPage() {
  return (
    <main id="main" tabIndex={-1} className="studio-page">
      <JsonLd data={webPageSchema(title, description, "/videos")} />
      <header className="studio-intro">
        <h1>Studio <em>experiments.</em></h1>
        <p>Films we make to see where an idea can go. Want something like this for your brand? Let’s make it.</p>
      </header>
      <figure className="studio-screening studio-screening-portrait">
        <FilmPlayer title="Boots" src="/films/boots.mp4" poster="/films/boots-poster.webp" width={720} height={1280} />
        <figcaption><span className="studio-kicker">Portfolio No. 1 · 24 sec</span><strong>Boots</strong></figcaption>
      </figure>
      <figure className="studio-screening">
        <FilmPlayer title="Port Version" src="/films/port-version.mp4" poster="/films/port-version.webp" width={960} height={720} />
        <figcaption><span className="studio-kicker">Studio film · 39 sec</span><strong>Port Version</strong></figcaption>
      </figure>
      <p className="mx-auto mt-6 max-w-[850px] text-center text-sm">Featuring <Link href="/about-joseph" className="underline underline-offset-4">Yusuf and Roj</Link>.</p>
      <div className="studio-actions">
        <Link className="studio-cta" href="/#start">Get 3 free ideas ↗</Link>
      </div>
    </main>
  );
}
