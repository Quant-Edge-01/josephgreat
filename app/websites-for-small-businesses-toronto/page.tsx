import { PRICE_RANGE } from '@/lib/site';
import DiscoveryService from '@/components/DiscoveryService';
import { DISCOVERY_SERVICES } from '@/lib/discovery-services';
import { pageMetadata } from '@/lib/seo';
const service = DISCOVERY_SERVICES[3];
export const metadata = pageMetadata(service.title + ' | Joseph The Great', service.intro + ` CAD ${PRICE_RANGE}/month depending on scope; ad spend separate.`, '/websites-for-small-businesses-toronto');
export default function Page() { return <DiscoveryService service={service} />; }
