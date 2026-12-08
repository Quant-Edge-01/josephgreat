import Link from 'next/link';
import Image from 'next/image';
import { WORKS } from '@/lib/works';
import { CASE_NOTES } from '@/lib/case-notes';
import { ServiceDocument, DocumentSection } from '@/components/ServiceDocument';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, webPageSchema } from '@/lib/seo';

const title = 'Real work. Clear numbers.';
const intro = 'Client work, founder projects and a TikTok collaboration. Open each case for the screenshots.';
export const metadata = pageMetadata('Case Studies & Evidence | Joseph The Great', intro, '/case-studies');

const limits: Record<string, string> = {
  'dream-alteration': 'Conversations, not confirmed bookings or sales.',
  'spartan-gymnastics': 'Reach, not measured enrolments.',
  joeroblox85: 'Joseph’s own channel, not a client.',
  'tiktok-collaboration': 'Built from zero with one collaborator. TikTok sales attribution is unverified.',
  quantlarper: 'Founder-owned project. 25 paid purchases reported by Yusuf; transaction records and attribution are not published.',
};

function Cases() {
  return <div className="grid gap-8 md:grid-cols-2">{WORKS.map(work => <article key={work.slug} className="border-t border-neon/25 pt-6">
    <Link href={`/works/${work.slug}`} className="group block">
      <Image src={work.cover} alt={`${work.title} case preview`} width={700} height={700} className="h-72 w-full object-contain object-left transition-transform duration-300 group-hover:scale-[1.02]" />
      <h3 className="t-grotesk mt-5 text-2xl text-neon">{work.title} ↗</h3>
    </Link>
    <p className="t-mono mt-3 text-neon/80">{work.local ? 'Local business work'  : work.slug === 'tiktok-collaboration' ? 'Collaborative project' : 'Founder-owned project'}</p>
    <p className="s-body mt-3 text-cream">{CASE_NOTES[work.slug].result} · {CASE_NOTES[work.slug].label}</p>
    <p className="mt-2 text-base text-cream/65">{limits[work.slug]}</p>
  </article>)}</div>;
}

export default function Page() {
  return <ServiceDocument title={title} intro={intro} path="/case-studies">
    <JsonLd data={webPageSchema(title, intro, '/case-studies')} />
    <DocumentSection title="Selected work"><Cases /></DocumentSection>
    <DocumentSection title="In testing: GEO pilot">
      <p>Early Google Search Console snapshot: 146 impressions and 4 clicks with a three-month filter. We reviewed the snapshot after roughly 10 days of experimental testing.</p>
      <Link href="/ai-search-toronto#geo-pilot-results" className="text-neon underline">See the GEO pilot evidence ↗</Link>
    </DocumentSection>
    <p className="mx-auto max-w-3xl text-base text-cream/65">Dream’s nine qualified leads are owner-reported; bookings and sales were not tracked in that case. Quant Larper’s 25 paid purchases are founder-reported without a published transaction record. Views alone do not prove sales.</p>
  </ServiceDocument>;
}
