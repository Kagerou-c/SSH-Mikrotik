import { createBGPListMethods, bgpCommonFlags } from '../list-tool.js';

const properties = [
    'name', 'vrf', 'rd', 'site-id', 'cisco-id', 'import-route-targets', 'export-route-targets',
    'local-pref', 'interface-list', 'pw-type', 'pw-l2mtu', 'pw-control-word', 'bridge',
    'bridge-cost', 'bridge-horizon', 'bridge-pvid', 'current-peers', ...bgpCommonFlags,
];
const writableProperties = properties.filter((property) => property !== 'current-peers');
const methods = createBGPListMethods('/routing/bgp/vpls', writableProperties, properties);

class BGPVpls {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// current-peers is read-only; other fields follow the BGP VPLS CLI reference.
export default new BGPVpls();
