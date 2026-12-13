import { registerdMethods } from '../../../../utils/methods.js';

const ospfInterfaceFields = {
    writable: {
        interface: 'interface',
        address: 'address',
        area: 'area',
        instanceId: 'instance-id',
        type: 'type',
        auth: 'auth',
        authKey: 'auth-key',
        authId: 'auth-id',
        cost: 'cost',
        priority: 'priority',
        passive: 'passive',
        useBfd: 'use-bfd',
        retransmitInterval: 'retransmit-interval',
        transmitDelay: 'transmit-delay',
        helloInterval: 'hello-interval',
        deadInterval: 'dead-interval',
        vlinkTransitArea: 'vlink-transit-area',
        vlinkNeighborId: 'vlink-neighbor-id',
        disabled: 'disabled',
    },
    readable: {
        dynamic: 'dynamic', state: 'state', dr: 'dr', bdr: 'bdr',
        vlinkRemoteAddress: 'vlink-remote-address',
    },
};

const registeredMethods = registerdMethods('/routing/ospf/interface', {
    writableFields: ospfInterfaceFields.writable,
    readableFields: ospfInterfaceFields.readable,
});

class OSPFInterfaces {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Properties follow the RouterOS 7 /routing/ospf/interface CLI reference.
export default new OSPFInterfaces();
