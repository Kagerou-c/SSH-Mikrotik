import { registerdMethods } from '../../../utils/methods.js';

const serviceFields = {
    // Writable properties — used by set
    writable: {
        address: 'address',
        availableFrom: 'available-from',
        port: 'port',
        certificate: 'certificate',
        tlsVersion: 'tls-version',
        vrf: 'vrf',
        maxSessions: 'max-sessions',
        disabled: 'disabled',
    },
    // Read-only properties — used by find/where
    readable: {
        name: 'name',
        invalid: 'invalid',
    },
};

const registeredMethods = registerdMethods('/ip service', {
    writableFields: serviceFields.writable,
    readableFields: serviceFields.readable,
});

class Service {
    set(data) { return registeredMethods.set(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Built-in services cannot be added or removed in RouterOS /ip/service.
export default new Service();
