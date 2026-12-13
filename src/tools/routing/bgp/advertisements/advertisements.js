import { createBGPReadMethods } from '../list-tool.js';

const fields = [
    'peer', 'dst', 'afi', 'local-pref', 'med', 'nexthop', 'nlri', 'withdrawn', 'origin',
    'as-path', 'as4-path', 'communities', 'ext-communities', 'large-communities',
    'atomic-aggregate', 'aggregator', 'as4-aggregator', 'originator-id', 'cluster-list',
    'igp-metric', 'otc',
];
const methods = createBGPReadMethods('/routing/bgp/advertisements', fields);

class BGPAdvertisements {
    print(data = {}) { return methods.print(data); }
}

// BGP advertisements are read-only and expose the outgoing NLRI and attributes.
export default new BGPAdvertisements();
