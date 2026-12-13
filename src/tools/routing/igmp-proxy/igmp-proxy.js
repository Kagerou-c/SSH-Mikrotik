import { registerdMethods } from '../../../utils/methods.js';

const routingIgmpProxyFields = {
    writable: {
        robustness: 'robustness',
        queryInterval: 'query-interval',
        queryResponseInterval: 'query-response-interval',
        lastMemberQueryInterval: 'last-member-query-interval',
    },
    readable: {},
};

const methods = registerdMethods('/routing/igmp-proxy', {
    writableFields: routingIgmpProxyFields.writable,
    readableFields: routingIgmpProxyFields.readable,
});

class RoutingIgmpProxy {
    set(data) { return methods.set(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 settings: robustness, query-interval, query-response-interval,
// last-member-query-interval.
export default new RoutingIgmpProxy();
