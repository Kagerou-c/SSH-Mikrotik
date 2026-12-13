import { registerdMethods } from '../../../utils/methods.js';
import { buildQuery, buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';
import { filterFields } from '../filter/add-filter.js';

const caleaFields = {
    writable: {
        ...Object.fromEntries(Object.entries(filterFields.writable).filter(([key]) =>
            !['jumpTarget', 'rejectWith', 'hwOffload'].includes(key))),
        sniffTarget: 'sniff-target',
        sniffTargetPort: 'sniff-target-port',
        sniffId: 'sniff-id',
    },
    readable: filterFields.readable,
};

const registeredMethods = registerdMethods('/ip firewall calea', {
    writableFields: caleaFields.writable,
    readableFields: caleaFields.readable,
});
const findFields = { ...caleaFields.writable, ...caleaFields.readable };
Object.assign(registeredMethods, {
    move: ({ where = {}, destination } = {}) => {
        const current = checkValidData(where, findFields);
        const target = checkValidData({ destination }, { destination: 'destination' });
        return {
            command: buildQueryFind('/ip firewall calea move', current.validData, target.validData),
            error: [current.fieldsError, target.fieldsError].filter(Boolean),
        };
    },
    resetCounters: (where = {}) => {
        const result = checkValidData(where, findFields);
        return { command: buildQueryFind('/ip firewall calea reset-counters', result.validData), error: result.fieldsError };
    },
    resetCountersAll: () => ({ command: '/ip firewall calea reset-counters-all', error: '' }),
    print: ({ where = {}, detail, all, static: staticEntries, dynamic, stats, countOnly } = {}) => {
        const result = checkValidData(where, findFields);
        const options = [all && 'all', staticEntries && 'static', dynamic && 'dynamic', stats && 'stats', countOnly && 'count-only'].filter(Boolean).join(' ');
        return {
            command: buildQuery(`/ip firewall calea print${options ? ` ${options}` : ''}`, result.validData, true, { detail: detail ?? true }),
            error: result.fieldsError,
        };
    },
});

class FirewallCalea {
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

// Writable CALEA sniffing matchers and read-only rule counters/flags follow the RouterOS v7 CLI reference.
export default new FirewallCalea();
