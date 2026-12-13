import { registerdMethods } from '../../../../utils/methods.js';

const ospfStaticNeighborFields = {
    writable: {
        area: 'area',
        address: 'address',
        instanceId: 'instance-id',
        pollInterval: 'poll-interval',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: { inactive: 'inactive' },
};

const registeredMethods = registerdMethods('/routing/ospf/static-neighbor', {
    writableFields: ospfStaticNeighborFields.writable,
    readableFields: ospfStaticNeighborFields.readable,
});

class OSPFStaticNeighbors {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Properties follow the RouterOS 7 /routing/ospf/static-neighbor CLI reference.
export default new OSPFStaticNeighbors();
