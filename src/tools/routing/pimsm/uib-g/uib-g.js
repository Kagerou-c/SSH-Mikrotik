import { registerdMethods } from '../../../../utils/methods.js';

const pimsmUibGFields = {
    writable: {},
    readable: {
        rpLocal: 'rp-local',
        instance: 'instance',
        group: 'group',
        rp: 'rp',
        rpf: 'rpf',
    },
};

const methods = registerdMethods('/routing/pimsm/uib-g', {
    writableFields: pimsmUibGFields.writable,
    readableFields: pimsmUibGFields.readable,
});

class PIMSMUibG {
    print(data = {}) { return methods.print(data); }
}

// Read-only RouterOS 7 flags and properties follow /routing/pimsm/uib-g.
export default new PIMSMUibG();
