import { registerdMethods } from '../../../../utils/methods.js';

const ospfNeighborFields = {
    writable: {},
    readable: {
        instance: 'instance',
        area: 'area',
        interface: 'interface',
        address: 'address',
        priority: 'priority',
        routerId: 'router-id',
        dr: 'dr',
        bdr: 'bdr',
        state: 'state',
        stateChanges: 'state-changes',
        lsRetransmits: 'ls-retransmits',
        lsRequests: 'ls-requests',
        dbSummaries: 'db-summaries',
        adjacency: 'adjacency',
        timeout: 'timeout',
        virtual: 'virtual',
        dynamic: 'dynamic',
    },
};

const registeredMethods = registerdMethods('/routing/ospf/neighbor', {
    writableFields: ospfNeighborFields.writable,
    readableFields: ospfNeighborFields.readable,
});

class OSPFNeighbors {
    print(data = {}) { return registeredMethods.print(data); }
}

// Properties follow the RouterOS 7 /routing/ospf/neighbor CLI reference (read-only).
export default new OSPFNeighbors();
