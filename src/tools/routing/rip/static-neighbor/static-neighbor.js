import { registerdMethods } from '../../../../utils/methods.js';

const ripStaticNeighborFields = {
    writable: {
        instance: 'instance',
        address: 'address',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {},
};

const methods = registerdMethods('/routing/rip/static-neighbor', {
    writableFields: ripStaticNeighborFields.writable,
    readableFields: ripStaticNeighborFields.readable,
});

class RIPStaticNeighbor {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 static-neighbor properties: instance, address, comment, disabled.
export default new RIPStaticNeighbor();
