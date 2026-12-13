import { registerdMethods } from "../../../../utils/methods";

const BFDNeighborFields = {
    writable: {},
    readable: {
        actualTxInterval: 'actual-tx-interval',
        localAddress: 'local-address',
        multihop: 'multihop',
        multiplier: 'multiplier',
        packetsRx: 'packets-rx',
        packetsTx: 'packets-tx',
        remoteAddress: 'remote-address',
        remoteMinRx: 'remote-min-rx',
        requiredMinRx: 'required-min-rx',
        desiredTxInterval: 'desired-tx-interval',
        state: 'state',
        stateChanges: 'state-changes',
    },
};

const registeredMethods = registerdMethods('/routing bfd session', {
    writableFields: BFDNeighborFields.writable,
    readableFields: BFDNeighborFields.readable,
});

class BFDNeighbors {
    print(data = {}) { return registeredMethods.print(data); }
}

// Read-only BFD session properties; RouterOS 7 exposes these under /routing bfd session.
export default new BFDNeighbors();
