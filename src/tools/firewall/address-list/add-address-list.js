import { registerdMethods } from '../../../utils/methods.js';
import { buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const addressListFields = {
    // Writable properties — used by add, set
    writable: {
        list: 'list',
        nameList: 'list', // backward compat
        address: 'address',
        timeout: 'timeout',
        dynamic: 'dynamic',
        timeOut: 'timeout', // backward compat
        disabled: 'disabled',
        comment: 'comment',
    },
    // Read-only properties — only for find/where
    readable: {
        creationTime: 'creation-time',
    },
};

const findFields = { ...addressListFields.writable, ...addressListFields.readable };

const baseMethods = registerdMethods('/ip firewall address-list', {
    writableFields: addressListFields.writable,
    readableFields: addressListFields.readable,
});

const registeredMethods = {
    ...baseMethods,

    move: ({ where = {}, destination } = {}) => {
        const currentResult = checkValidData(where, findFields);
        const destinationResult = checkValidData({ destination }, { destination: 'destination' });
        return {
            command: buildQueryFind('/ip firewall address-list move', currentResult.validData, destinationResult.validData),
            error: [currentResult.fieldsError, destinationResult.fieldsError].filter(Boolean),
        };
    },
};

class AddressList {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    move(data) { return registeredMethods.move(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new AddressList();

// Backward compat
export const addAddressList = (connOrData, maybeData) => {
    const data = maybeData !== undefined ? maybeData : connOrData;
    return registeredMethods.add(data);
};

export const testAddressList = (d) => {
    const query = registeredMethods[d?.type] || registeredMethods.add;
    return query(d);
};
