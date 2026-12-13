import { registerdMethods } from '../../../utils/methods.js';
import { buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const walledGardenFields = {
    writable: {
        action: 'action',
        server: 'server',
        srcAddress: 'src-address',
        method: 'method',
        dstHost: 'dst-host',
        dstPort: 'dst-port',
        path: 'path',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        dstAddress: 'dst-address',
        hits: 'hits',
        invalid: 'invalid',
    },
};

const findFields = { ...walledGardenFields.writable, ...walledGardenFields.readable };

const base = registerdMethods('/ip hotspot walled-garden', {
    writableFields: walledGardenFields.writable,
    readableFields: walledGardenFields.readable,
});

const registeredMethods = {
    ...base,

    resetCounters: (data = {}) => {
        const result = checkValidData(data, findFields);
        return {
            command: buildQueryFind('/ip hotspot walled-garden reset-counters', result.validData),
            error: result.fieldsError,
        };
    },

    resetCountersAll: () => ({ command: '/ip hotspot walled-garden reset-counters-all', error: '' }),
};

class HotspotWalledGarden {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    resetCounters(data) { return registeredMethods.resetCounters(data); }
    resetCountersAll() { return registeredMethods.resetCountersAll(); }
    print({ where, detail } = {}) { return registeredMethods.print({ where, detail }); }
}

export default new HotspotWalledGarden();
