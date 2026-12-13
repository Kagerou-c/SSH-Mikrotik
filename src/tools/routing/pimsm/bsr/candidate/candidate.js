import { registerdMethods } from '../../../../../utils/methods.js';

const pimsmBsrCandidateFields = {
    writable: {
        instance: 'instance',
        address: 'address',
        scope4: 'scope4',
        scope6: 'scope6',
        priority: 'priority',
        hashMaskLength: 'hash-mask-length',
        hashmaskLength: 'hashmask-length',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        inactive: 'inactive',
        state: 'state',
    },
};

const methods = registerdMethods('/routing/pimsm/bsr/candidate', {
    writableFields: pimsmBsrCandidateFields.writable,
    readableFields: pimsmBsrCandidateFields.readable,
});

class PIMSMBsrCandidate {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// Properties include both hash-mask-length spellings listed in the RouterOS 7 CLI reference.
export default new PIMSMBsrCandidate();
