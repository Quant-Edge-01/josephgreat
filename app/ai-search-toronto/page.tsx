import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { DocumentSection, ServiceDocument } from '@/components/ServiceDocument';
import { pageMetadata, serviceSchema } from '@/lib/seo';

const path = '/ai-search-toronto';
const title = 'Make your business easy to find.';
const intro = 'Joseph The Great offers AI search optimization (GEO) for Toronto and GTA small businesses. I make your services, location and proof easier for search engines and AI assistants to find and understand.';

export const metadata = pageMetadata('AI Search & GEO for Toronto Small Businesses | Joseph The Great', intro, path);

export default function AiSearchPage() {
  return <ServiceDocument title={title} intro={intro} path={path} kicker="AI SEARCH / GEO · TORONTO & GTA">
    <JsonLd data={serviceSchema('AI search optimization for Toronto small businesses', intro, path, 'AI search optimization (GEO)')} />
    <DocumentSection title="What I work on">
      <ul className="grid gap-5 sm:grid-cols-3">
        <li className="border border-neon/25 p-5"><strong>Access</strong><br />Check what search crawlers can read and what gets in their way.</li>
        <li className="border border-neon/25 p-5"><strong>Clarity</strong><br />Put services, service areas and real work into clear, linked pages.</li>
        <li className="border border-neon/25 p-5"><strong>Measurement</strong><br />Repeat a set of real buyer questions and track mentions, citations and enquiry sources.</li>
      </ul>
      <p>We agree on the pages, technical fixes and reporting before starting. Scope determines the fee.</p>
    </DocumentSection>
    <DocumentSection title="In the lab: Dream Alterations">
      <div className="grid items-center gap-8 sm:grid-cols-2">
        <Image src="/works/dream-alteration/03.jpg" width={1600} height={1539} sizes="(min-width: 640px) 420px, 90vw" alt="Dream Alterations Instagram profile and bridal work; portfolio snapshot" className="h-auto w-full border border-neon/25 p-2" />
        <div className="space-y-4">
          <p>We’re testing GEO with this GTA bridal alterations business. The pilot focuses on clear service pages, real bridal work and an easy way to enquire.</p>
          <p>AI recommendations and leads from this pilot are still unverified.</p>
          <p><Link className="text-neon underline" href="/works/dream-alteration">See the Dream Alterations portfolio ↗</Link><br /><a className="text-neon underline" href="https://dreamalterations.ca/">Visit the Dream Alterations site ↗</a></p>
        </div>
      </div>
    </DocumentSection>
    <DocumentSection title="Early GEO pilot results">
      <div id="geo-pilot-results" className="space-y-5">
        <p>We reviewed an early snapshot after roughly 10 days of experimental GEO testing. The figures below are from Google Search Console with the three-month filter selected. The screenshot does not identify the site, and these totals are not limited to the test dates.</p>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div><dt>Impressions</dt><dd className="t-grotesk text-3xl text-neon">146</dd></div>
          <div><dt>Clicks</dt><dd className="t-grotesk text-3xl text-neon">4</dd></div>
          <div><dt>Click-through rate</dt><dd className="t-grotesk text-3xl text-neon">2.7%</dd></div>
          <div><dt>Avg. position</dt><dd className="t-grotesk text-3xl text-neon">27.4</dd></div>
        </dl>
        <figure>
          <Image src="/geo/search-console-december-2026.webp" width={1600} height={925} sizes="(min-width: 900px) 896px, 90vw" alt="Google Search Console Web performance with a three-month filter: 146 impressions, 4 clicks, 2.7% click-through rate, and 27.4 average position." className="h-auto w-full border border-neon/25" />
          <figcaption className="mt-3 text-sm text-cream/70">Google Search Console · Web search · December 2026 snapshot</figcaption>
        </figure>
        <p>ChatGPT recommendations, ChatGPT referrals and the effect of GEO on these numbers are still unverified.</p>
      </div>
    </DocumentSection>
    <DocumentSection title="Can you guarantee a recommendation?">
      <p>Recommendations and citations vary with the question and the search system. I can improve what your site makes available and measure what shows up over time.</p>
    </DocumentSection>
  </ServiceDocument>;
}
