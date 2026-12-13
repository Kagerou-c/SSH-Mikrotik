import { registerdMethods } from '../../../utils/methods.js';

const nexthopFields = {
    writable: {},
    readable: {
        unresolved: 'unresolved',
        reachable: 'reachable',
        afi: 'afi',
        address: 'address',
        gwState: 'gw-state',
        prevReachable: 'prev-reachable',
        scope: 'scope',
        targetScope: 'target-scope',
        checkGateway: 'check-gateway',
        gwCheckOk: 'gw-check-ok',
        interfaceOk: 'interface-ok',
        bgpVpn: 'bgp-vpn',
        hops: 'hops',
        routes: 'routes',
        immediateGwAddress: 'immediate-gw.address',
        immediateGwWeight: 'immediate-gw.weight',
        immediateGwFlapCount: 'immediate-gw.flap-count',
        immediateGwInterfaceIdx: 'immediate-gw.interface-idx',
        immediateGwMplsPeerId: 'immediate-gw.mpls-peer-id',
        immediateGwMplsLabel: 'immediate-gw.mpls-label',
        immediateGwBlackhole: 'immediate-gw.blackhole',
        links: 'links',
        linksLinkType: 'links.link-type',
        linksAddress: 'links.address',
        linksRouteId: 'links.route-id',
        linksFwpId: 'links.fwp-id',
        linksOk: 'links.ok',
        linksCost: 'links.cost',
        linksReach: 'links.reach',
    },
};

const methods = registerdMethods('/routing/nexthop', {
    writableFields: nexthopFields.writable,
    readableFields: nexthopFields.readable,
});

class RoutingNexthop {
    print(data = {}) { return methods.print(data); }
}

// Read-only flags and properties follow the RouterOS 7 /routing/nexthop CLI reference.
export default new RoutingNexthop();
