import { registerdMethods } from '../../../utils/methods.js';

const packingFields = {
    // Writable properties — used by add, set, and find/where
    writable: {
        interface: 'interface',
        packing: 'packing',
        unpacking: 'unpacking',
        aggregatedSize: 'aggregated-size',
        disabled: 'disabled',
    },
    readable: {},
};

const registeredMethods = registerdMethods('/ip packing', {
    writableFields: packingFields.writable,
    readableFields: packingFields.readable,
});

class Packing {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Properties and commands follow the MikroTik RouterOS /ip/packing CLI reference (no exclusive methods/submenus).
export default new Packing();
