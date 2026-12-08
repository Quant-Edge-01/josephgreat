import { PRICE_RANGE } from '@/lib/site';
import DiscoveryService from '@/components/DiscoveryService';
import { DISCOVERY_SERVICES } from '@/lib/discovery-services';
import { pageMetadata } from '@/lib/seo';
const service = DISCOVERY_SERVICES[2];
export const metadata = pageMetadata(service.title + ' | Joseph The Great', service.intro + ` CAD ${PRICE_RANGE}/month depending on scope; ad spend separate.`, '/creative-marketing-toronto');
export default function Page() { return <DiscoveryService service={service} />; }
