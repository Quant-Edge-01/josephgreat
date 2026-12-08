import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { pageMetadata, webPageSchema } from "@/lib/seo";
import "../studio-pages.css";

const title = "Results | Joseph The Great";
const description = "Selected results from Joseph The Great: YouTube, Quant Larper, Dream Alterations, organic TikTok and an early GEO pilot.";
export const metadata = pageMetadata(title, description, "/results");

const results = [
  { name: "Joe Roblox", platform: "YouTube · Founder’s channel", number: "33.1M", detail: "lifetime channel views", note: "8.4M views on a single Short.", slug: "joeroblox85" },
  { name: "Quant Larper", platform: "Instagram · Founder project", number: "1.2M", detail: "views in 30 days", note: "$0 ad spend.", slug: "quantlarper" },
  { name: "Dream Alterations", platform: "Instagram · GTA bridal client", number: "501.5K", detail: "organic views on one Reel", note: "$0 ad spend on this Reel.", slug: "dream-alteration" },
  { name: "TikTok side project", platform: "TikTok · Two-person collaboration", number: "275.4K", detail: "views in about five days", note: "$0 ad spend.", slug: "tiktok-collaboration" },
];

export default function ResultsPage() {
  return (
    <main id="main" tabIndex={-1} className="studio-page">
      <JsonLd data={webPageSchema(title, description, "/results")} />
      <header className="studio-intro">
        <h1>Real work.<br /><em>Real numbers.</em></h1>
        <p>Pick a project to see the work and the screenshots behind the numbers.</p>
      </header>
      <div className="studio-results">
        {results.map((result) => (
          <article key={result.slug}>
            <Link href={`/works/${result.slug}`} className="studio-result">
              <div>
                <p className="studio-kicker">{result.platform}</p>
                <h2>{result.name}</h2>
              </div>
              <div className="studio-result-detail">
                <p className="studio-number">{result.number}</p>
                <p>{result.detail}</p>
                <p>{result.note}</p>
              </div>
              <span className="studio-arrow" aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
        <article>
          <Link href="/ai-search-toronto#geo-pilot-results" className="studio-result">
            <div>
              <p className="studio-kicker">Experimental pilot · Google Search</p>
              <h2>Early GEO results</h2>
            </div>
            <div className="studio-result-detail">
              <p className="studio-number">146</p>
              <p>impressions · 4 clicks</p>
              <p>Three-month Search Console snapshot reviewed after roughly 10 days of testing.</p>
            </div>
            <span className="studio-arrow" aria-hidden="true">↗</span>
          </Link>
        </article>
      </div>
      <div className="studio-actions">
        <a href="https://www.youtube.com/channel/UCEGBkY1pOsm1IFWn6L_04Qw">Visit Joe Roblox on YouTube ↗</a>
        <Link href="/case-studies">All case studies ↗</Link>
        <Link className="studio-cta" href="/#start">Get 3 free ideas ↗</Link>
      </div>
    </main>
  );
}
