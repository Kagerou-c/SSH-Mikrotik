import { createBGPListMethods, bgpCommonFlags } from '../list-tool.js';

const properties = [
    'name', 'instance', 'route-distinguisher', 'vrf', 'label-allocation-policy',
    'import.route-targets', 'export.route-targets', 'import.filter-chain', 'export.filter-select',
    'export.filter-chain', 'export.redistribute', ...bgpCommonFlags,
];
const BGPVpnFields = {
    writable : {
        name : 'name',
        instance : 'instance',
        routeDistinguisher : 'route-distinguisher',
        vrf : 'vrf',
        labelAllocationPolicy : 'label-allocation-policy',
        importRouteTargets : 'import.route-targets',
        exportRouteTargets : 'export.route-targets',
        importFilterChain : 'import.filter-chain',
        exportFilterSelect : 'export.filter-select',
        exportFilterChain : 'export.filter-chain',
        exportRedistribute : 'export.redistribute',
        ...bgpCommonFlags
    },
    readable :{

    }
}
const methods = createBGPListMethods('/routing/bgp/vpn', {
    writableProperties: BGPVpnFields.writable,
    readableProperties: BGPVpnFields.readable,
});

class BGPVpn {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// L3VPN configuration fields follow the RouterOS BGP VPN CLI reference.
export default new BGPVpn();
