import { registerdMethods } from '../../../../utils/methods.js';

const ripInstanceFields = {
    writable: {
        name: 'name',
        vrf: 'vrf',
        afi: 'afi',
        inFilterChain: 'in-filter-chain',
        outFilterSelect: 'out-filter-select',
        outFilterChain: 'out-filter-chain',
        redistribute: 'redistribute',
        originateDefault: 'originate-default',
        routeTimeout: 'route-timeout',
        routeGcTimeout: 'route-gc-timeout',
        updateInterval: 'update-interval',
        routingTable: 'routing-table',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {},
};

const methods = registerdMethods('/routing/rip/instance', {
    writableFields: ripInstanceFields.writable,
    readableFields: ripInstanceFields.readable,
});

class RIPInstance {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 instance properties: name, vrf, afi, in-filter-chain, out-filter-select,
// out-filter-chain, redistribute, originate-default, route-timeout, route-gc-timeout,
// update-interval, routing-table, comment, disabled.
export default new RIPInstance();
