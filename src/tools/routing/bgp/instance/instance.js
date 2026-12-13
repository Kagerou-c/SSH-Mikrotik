import { createBGPListMethods, bgpCommonFlags } from '../list-tool.js';

const properties = [
    'name', 'routing-table', 'vrf', 'router-id', 'as', 'cluster-id', 'ignore-as-path-len',
    'multipath', 'always-compare-med', ...bgpCommonFlags,
];
const methods = createBGPListMethods('/routing/bgp/instance', properties, properties);

class BGPInstance {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// BGP instance configuration fields follow the RouterOS CLI reference.
export default new BGPInstance();
