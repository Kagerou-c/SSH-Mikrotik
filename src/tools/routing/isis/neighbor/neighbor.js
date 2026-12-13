import { registerdMethods } from '../../../../utils/methods.js';

const isisNeighborFields = {
    writable: {},
    readable: {
        instance: 'instance',
        interface: 'interface',
        levelType: 'level-type',
        snpa: 'snpa',
        srcid: 'srcid',
        state: 'state',
        dynamic: 'dynamic',
    },
};

const methods = registerdMethods('/routing/isis/neighbor', {
    writableFields: isisNeighborFields.writable,
    readableFields: isisNeighborFields.readable,
});

class ISISNeighbors {
    print(data = {}) { return methods.print(data); }
}

// The read-only neighbor arguments and flags follow the RouterOS 7 CLI reference.
export default new ISISNeighbors();
