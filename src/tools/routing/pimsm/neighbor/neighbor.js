import { registerdMethods } from '../../../../utils/methods.js';

const pimsmNeighborFields = {
    writable: {},
    readable: {
        designatedRouter: 'designated-router',
        joinTracking: 'join-tracking',
        instance: 'instance',
        address: 'address',
        priority: 'priority',
        timeout: 'timeout',
        propagationDelay: 'propagation-delay',
        overrideInterval: 'override-interval',
    },
};

const methods = registerdMethods('/routing/pimsm/neighbor', {
    writableFields: pimsmNeighborFields.writable,
    readableFields: pimsmNeighborFields.readable,
});

class PIMSMNeighbor {
    print(data = {}) { return methods.print(data); }
}

// Read-only RouterOS 7 flags and properties follow /routing/pimsm/neighbor.
export default new PIMSMNeighbor();
