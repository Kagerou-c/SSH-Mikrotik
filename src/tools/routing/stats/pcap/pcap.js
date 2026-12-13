import { registerdMethods } from '../../../../utils/methods.js';

const routingStatsPcapFields = {
    writable: {},
    readable: {
        file: 'file',
        timestamp: 'timestamp',
        src: 'src',
        dst: 'dst',
        protocol: 'protocol',
        data: 'data',
        bgpType: 'bgp.type',
        bgpNotificationCode: 'bgp.notification.code',
        bgpNotificationSubcode: 'bgp.notification.subcode',
        bgpRouteRefreshAfi: 'bgp.route-refresh.afi',
        bgpRouteRefreshSafi: 'bgp.route-refresh.safi',
        bgpRouteRefreshSubtype: 'bgp.route-refresh.subtype',
        bgpUpdateLocalPref: 'bgp.update.local-pref',
        bgpUpdateMed: 'bgp.update.med',
        bgpUpdateNexthop: 'bgp.update.nexthop',
        bgpUpdateNlri: 'bgp.update.nlri',
        bgpUpdateWithdrawn: 'bgp.update.withdrawn',
        bgpUpdateOrigin: 'bgp.update.origin',
        bgpUpdateAsPath: 'bgp.update.as-path',
        bgpUpdateAs4Path: 'bgp.update.as4-path',
        bgpUpdateCommunities: 'bgp.update.communities',
        bgpUpdateExtCommunities: 'bgp.update.ext-communities',
        bgpUpdateLargeCommunities: 'bgp.update.large-communities',
        bgpUpdateAtomicAggregate: 'bgp.update.atomic-aggregate',
        bgpUpdateAggregator: 'bgp.update.aggregator',
        bgpUpdateAs4Aggregator: 'bgp.update.as4-aggregator',
        bgpUpdateOriginatorId: 'bgp.update.originator-id',
        bgpUpdateClusterList: 'bgp.update.cluster-list',
    },
};

const methods = registerdMethods('/routing/stats/pcap', {
    writableFields: routingStatsPcapFields.writable,
    readableFields: routingStatsPcapFields.readable,
});

class RoutingStatsPcap {
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 read-only properties: file, timestamp, src, dst, protocol, data, and
// all documented bgp.* fields. This menu is unavailable on smips devices.
export default new RoutingStatsPcap();
