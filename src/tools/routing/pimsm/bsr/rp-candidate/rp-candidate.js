import { registerdMethods } from '../../../../../utils/methods.js';

const pimsmBsrRpCandidateFields = {
    writable: {
        instance: 'instance',
        group: 'group',
        address: 'address',
        priority: 'priority',
        holdtime: 'holdtime',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        inactive: 'inactive',
    },
};

const methods = registerdMethods('/routing/pimsm/bsr/rp-candidate', {
    writableFields: pimsmBsrRpCandidateFields.writable,
    readableFields: pimsmBsrRpCandidateFields.readable,
});

class PIMSMBsrRpCandidate {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 rp-candidate properties: instance, group, address, priority, holdtime,
// comment, disabled, inactive.
export default new PIMSMBsrRpCandidate();
