import { registerdMethods } from '../../../../../utils/methods.js';

const pimsmBsrRpSetFields = {
    writable: {},
    readable: {
        instance: 'instance',
        group: 'group',
        rpAddress: 'rp.address',
        rpPriority: 'rp.priority',
        rpTimeout: 'rp.timeout',
    },
};

const methods = registerdMethods('/routing/pimsm/bsr/rp-set', {
    writableFields: pimsmBsrRpSetFields.writable,
    readableFields: pimsmBsrRpSetFields.readable,
});

class PIMSMBsrRpSet {
    print(data = {}) { return methods.print(data); }
}

// Read-only RouterOS 7 properties include each documented rp object member.
export default new PIMSMBsrRpSet();
