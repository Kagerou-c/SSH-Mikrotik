import { registerdMethods } from '../../../../utils/methods.js';

const routingIgmpProxyInterfaceFields = {
    writable: {
        interface: 'interface',
        upstream: 'upstream',
        threshold: 'threshold',
        alternativeSubnets: 'alternative-subnets',
        robustness: 'robustness',
        queryInterval: 'query-interval',
        queryResponseInterval: 'query-response-interval',
        lastMemberQueryInterval: 'last-member-query-interval',
        disabled: 'disabled',
    },
    readable: {
        inactive: 'inactive',
        dynamic: 'dynamic',
        stateQuerier: 'state.querier',
        stateSourceIpAddress: 'state.source-ip-address',
        stateRxBytes: 'state.rx-bytes',
        stateRxPackets: 'state.rx-packets',
        stateTxBytes: 'state.tx-bytes',
        stateTxPackets: 'state.tx-packets',
        stateRobustness: 'state.robustness',
        stateQueryInterval: 'state.query-interval',
    },
};

const methods = registerdMethods('/routing/igmp-proxy/interface', {
    writableFields: routingIgmpProxyInterfaceFields.writable,
    readableFields: routingIgmpProxyInterfaceFields.readable,
});

class RoutingIgmpProxyInterface {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 flags: disabled, inactive, dynamic. Writable properties: interface,
// upstream, threshold, alternative-subnets, robustness, query-interval,
// query-response-interval, last-member-query-interval, disabled. All state.*
// properties documented by MikroTik are read-only.
export default new RoutingIgmpProxyInterface();
