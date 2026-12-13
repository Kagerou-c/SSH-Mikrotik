import { registerdMethods } from '../../../../utils/methods.js';

const ripNeighborFields = {
    writable: {},
    readable: {
        dynamic: 'dynamic',
        instance: 'instance',
        address: 'address',
        routes: 'routes',
        packetsTotal: 'packets-total',
        packetsBad: 'packets-bad',
        entriesBad: 'entries-bad',
        lastUpdate: 'last-update',
    },
};

const methods = registerdMethods('/routing/rip/neighbor', {
    writableFields: ripNeighborFields.writable,
    readableFields: ripNeighborFields.readable,
});

class RIPNeighbor {
    print(data = {}) { return methods.print(data); }
}

// Read-only RouterOS 7 dynamic flag and properties follow /routing/rip/neighbor.
export default new RIPNeighbor();
