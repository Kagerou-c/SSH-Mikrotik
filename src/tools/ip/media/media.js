import { registerdMethods } from '../../../utils/methods.js';

const mediaFields = {
    writable: {
        path: 'path',
        interface: 'interface',
        friendlyName: 'friendly-name',
        allowedIp: 'allowed-ip',
        allowedHostname: 'allowed-hostname',
    },
    readable: {
        status: 'status',
        disabled: 'disabled',
        dynamic: 'dynamic',
    },
};

const registeredMethods = registerdMethods('/ip media', {
    writableFields: mediaFields.writable,
    readableFields: mediaFields.readable,
});

class Media {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// DLNA server properties and runtime flags follow the RouterOS 7.26 /ip/media CLI reference.
export default new Media();
