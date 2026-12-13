import { registerdMethods } from '../../../utils/methods.js';
import { buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const layer7Fields = {
    // Writable properties — used by add, set
    writable: {
        name: 'name',
        regexp: 'regexp',
        script: 'regexp', // backward compat
        comment: 'comment',
    },
    // Read-only properties — only for find/where
    readable: {},
};

const findFields = { ...layer7Fields.writable, ...layer7Fields.readable };

const baseMethods = registerdMethods('/ip firewall layer7-protocol', {
    writableFields: layer7Fields.writable,
    readableFields: layer7Fields.readable,
});

const registeredMethods = {
    ...baseMethods,

    move: ({ where = {}, destination } = {}) => {
        const currentResult = checkValidData(where, findFields);
        const destinationResult = checkValidData({ destination }, { destination: 'destination' });
        return {
            command: buildQueryFind('/ip firewall layer7-protocol move', currentResult.validData, destinationResult.validData),
            error: [currentResult.fieldsError, destinationResult.fieldsError].filter(Boolean),
        };
    },
};

class Layer7 {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    move(data) { return registeredMethods.move(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new Layer7();

// Backward compat
export const addLayer7 = (connOrData, maybeData) => {
    const data = maybeData !== undefined ? maybeData : connOrData;
    return registeredMethods.add(data);
};

export const testLayer7 = (d) => {
    const query = registeredMethods[d?.type] || registeredMethods.add;
    return query(d);
};
