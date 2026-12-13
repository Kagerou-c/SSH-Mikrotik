import { registerdMethods } from '../../../utils/methods.js';

const servicePortFields = {
    writable: {
        ports: 'ports',
        sipDirectMedia: 'sip-direct-media',
        sipTimeout: 'sip-timeout',
        disabled: 'disabled',
    },
    readable: {
        name: 'name',
        invalid: 'invalid',
    },
};

const registeredMethods = registerdMethods('/ip firewall service-port', {
    writableFields: servicePortFields.writable,
    readableFields: servicePortFields.readable,
});

class FirewallServicePort {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new FirewallServicePort();
