import { registerdMethods } from '../../../../utils/methods.js';

const pimsmUibSgFields = {
    writable: {},
    readable: {
        keepalive: 'keepalive',
        sptBit: 'spt-bit',
        instance: 'instance',
        group: 'group',
        source: 'source',
        rpf: 'rpf',
        register: 'register',
    },
};

const methods = registerdMethods('/routing/pimsm/uib-sg', {
    writableFields: pimsmUibSgFields.writable,
    readableFields: pimsmUibSgFields.readable,
});

class PIMSMUibSG {
    print(data = {}) { return methods.print(data); }
}

// Read-only RouterOS 7 flags and properties follow /routing/pimsm/uib-sg.
export default new PIMSMUibSG();
