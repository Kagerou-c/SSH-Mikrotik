import { registerdMethods } from '../../../../../utils/methods.js';

const ospfInterfaceTemplateFields = {
    writable: {
        area: 'area',
        interfaces: 'interfaces',
        instanceId: 'instance-id',
        networks: 'networks',
        prefixList: 'prefix-list',
        type: 'type',
        auth: 'auth',
        authKey: 'auth-key',
        authId: 'auth-id',
        comment: 'comment',
        cost: 'cost',
        deadInterval: 'dead-interval',
        helloInterval: 'hello-interval',
        passive: 'passive',
        priority: 'priority',
        retransmitInterval: 'retransmit-interval',
        transmitDelay: 'transmit-delay',
        useBfd: 'use-bfd',
        disabled: 'disabled',
    },
    readable: { inactive: 'inactive' },
};

const registeredMethods = registerdMethods('/routing/ospf/interface-template', {
    writableFields: ospfInterfaceTemplateFields.writable,
    readableFields: ospfInterfaceTemplateFields.readable,
});

class OSPFInterfaceTemplates {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Properties follow the RouterOS 7 /routing/ospf/interface-template CLI reference.
export default new OSPFInterfaceTemplates();
