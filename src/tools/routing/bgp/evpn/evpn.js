import { createBGPListMethods, bgpCommonFlags } from '../list-tool.js';

const properties = [
    'name', 'instance', 'vrf', 'rd', 'vni', 'import.route-targets', 'export.route-targets',
    ...bgpCommonFlags,
];
const methods = createBGPListMethods('/routing/bgp/evpn', properties, properties);

class BGPEvpn {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// EVPN fields follow the RouterOS BGP EVPN CLI reference.
export default new BGPEvpn();
