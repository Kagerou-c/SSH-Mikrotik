import { registerdMethods } from '../../../../utils/methods.js';

const ospfInstanceFields = {
    writable: {
        name: 'name',
        version: 'version',
        vrf: 'vrf',
        routerId: 'router-id',
        outFilterSelect: 'out-filter-select',
        outFilterChain: 'out-filter-chain',
        originateDefault: 'originate-default',
        inFilterChain: 'in-filter-chain',
        routingTable: 'routing-table',
        mplsTeAddress: 'mpls-te-address',
        mplsTeArea: 'mpls-te-area',
        domainId: 'domain-id',
        domainTag: 'domain-tag',
        useDn: 'use-dn',
        redistribute: 'redistribute',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        inactive: 'inactive',
    },
};

const registeredMethods = registerdMethods('/routing/ospf/instance', {
    writableFields: ospfInstanceFields.writable,
    readableFields: ospfInstanceFields.readable,
});

class OSPFInstance {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// OSPF instance properties follow the RouterOS 7 CLI reference.
export default new OSPFInstance();
