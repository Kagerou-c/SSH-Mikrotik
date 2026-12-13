import { registerdMethods } from '../../../../utils/methods.js';

const routingIgmpProxyMfcFields = {
    writable: {
        group: 'group',
        source: 'source',
        upstreamInterface: 'upstream-interface',
        downstreamInterfaces: 'downstream-interfaces',
        disabled: 'disabled',
    },
    readable: {
        active: 'active',
        dynamic: 'dynamic',
        activeDownstreamInterfaces: 'active-downstream-interfaces',
        bytes: 'bytes',
        packets: 'packets',
        wrongPackets: 'wrong-packets',
    },
};

const methods = registerdMethods('/routing/igmp-proxy/mfc', {
    writableFields: routingIgmpProxyMfcFields.writable,
    readableFields: routingIgmpProxyMfcFields.readable,
});

class RoutingIgmpProxyMfc {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 flags: disabled, active, dynamic. Writable properties: group,
// source, upstream-interface, downstream-interfaces, disabled. Read-only
// properties: active-downstream-interfaces, bytes, packets, wrong-packets.
export default new RoutingIgmpProxyMfc();
