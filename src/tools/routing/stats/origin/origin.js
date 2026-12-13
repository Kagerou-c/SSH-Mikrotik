import { registerdMethods } from '../../../../utils/methods.js';

const routingStatsOriginFields = {
    writable: {},
    readable: {
        synthetic: 'synthetic',
        terminal: 'terminal',
        stopping: 'stopping',
        abandoned: 'abandoned',
        hold: 'hold',
        attrsUpdated: 'attrs-updated',
        attrsMerge: 'attrs-merge',
        name: 'name',
        type: 'type',
        instanceId: 'instance-id',
        dealerId: 'dealer-id',
        publisherIdx: 'publisher-idx',
        routeType: 'route-type',
        pid: 'pid',
        routeCount: 'route-count',
        inPolicy: 'in-policy',
        updateInPolicy: 'update.in-policy',
        totalRouteCount: 'total-route-count',
    },
};

const methods = registerdMethods('/routing/stats/origin', {
    writableFields: routingStatsOriginFields.writable,
    readableFields: routingStatsOriginFields.readable,
});

class RoutingStatsOrigin {
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 read-only flags and properties: Y, Z, X, A, H, U, M; name, type,
// instance-id, dealer-id, publisher-idx, route-type, pid, route-count, in-policy,
// update.in-policy, total-route-count.
export default new RoutingStatsOrigin();
