import { registerdMethods } from '../../../../utils/methods.js';

const routingStatsMemoryFields = {
    writable: {},
    readable: {
        procid: 'procid',
        name: 'name',
        reserved: 'reserved',
        used: 'used',
        free: 'free',
        fragmentation: 'fragmentation',
    },
};

const methods = registerdMethods('/routing/stats/memory', {
    writableFields: routingStatsMemoryFields.writable,
    readableFields: routingStatsMemoryFields.readable,
});

class RoutingStatsMemory {
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 read-only properties: procid, name, reserved, used, free, fragmentation.
export default new RoutingStatsMemory();
