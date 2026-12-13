import { registerdMethods } from '../../../utils/methods.js';
import { buildQuery, buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';
import { bridgeFilterFields } from '../filter/bridge-filter.js';

const caleaFields = {
    writable: {
        ...Object.fromEntries(Object.entries(bridgeFilterFields.writable).filter(([key]) =>
            !['jumpTarget', 'newPacketMark', 'newPriority', 'passthrough'].includes(key))),
        sniffTarget: 'sniff-target',
        sniffTargetPort: 'sniff-target-port',
        sniffId: 'sniff-id',
    },
    readable: bridgeFilterFields.readable,
};
const findFields = { ...caleaFields.writable, ...caleaFields.readable };
const base = registerdMethods('/interface bridge calea', {
    writableFields: caleaFields.writable,
    readableFields: caleaFields.readable,
});

const registeredMethods = {
    ...base,
    move: ({ where = {}, destination } = {}) => {
        const current = checkValidData(where, findFields);
        const target = checkValidData({ destination }, { destination: 'destination' });
        return {
            command: buildQueryFind('/interface bridge calea move', current.validData, target.validData),
            error: [current.fieldsError, target.fieldsError].filter(Boolean),
        };
    },
    resetCounters: (where = {}) => {
        const result = checkValidData(where, findFields);
        return {
            command: buildQueryFind('/interface bridge calea reset-counters', result.validData),
            error: result.fieldsError,
        };
    },
    resetCountersAll: () => ({ command: '/interface bridge calea reset-counters-all', error: '' }),
    print: ({ where = {}, detail, all, static: staticEntries, dynamic, stats, countOnly } = {}) => {
        const result = checkValidData(where, findFields);
        const options = [all && 'all', staticEntries && 'static', dynamic && 'dynamic', stats && 'stats', countOnly && 'count-only'].filter(Boolean).join(' ');
        return {
            command: buildQuery(`/interface bridge calea print${options ? ` ${options}` : ''}`, result.validData, true, { detail: detail ?? true }),
            error: result.fieldsError,
        };
    },
};

class BridgeCalea {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    move(data) { return registeredMethods.move(data); }
    resetCounters(data) { return registeredMethods.resetCounters(data); }
    resetCountersAll() { return registeredMethods.resetCountersAll(); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Writable matchers and sniff actions, read-only counters and rule flags follow the MikroTik CALEA CLI reference.
export default new BridgeCalea();
