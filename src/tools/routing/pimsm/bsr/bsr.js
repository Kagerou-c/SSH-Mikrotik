import { registerdMethods } from '../../../../utils/methods.js';

const pimsmBsrFields = {
    writable: {},
    readable: {
        dynamic: 'dynamic',
        instance: 'instance',
        scope4: 'scope4',
        scope6: 'scope6',
        address: 'address',
        priority: 'priority',
        hashMaskLength: 'hash-mask-length',
        state: 'state',
    },
};

const methods = registerdMethods('/routing/pimsm/bsr', {
    writableFields: pimsmBsrFields.writable,
    readableFields: pimsmBsrFields.readable,
});

class PIMSMBootstrapRouter {
    print(data = {}) { return methods.print(data); }
}

// Read-only RouterOS 7 flags and properties follow /routing/pimsm/bsr.
export default new PIMSMBootstrapRouter();
