import { registerdMethods } from '../../../utils/methods.js';

const servicePortFields = {
    writable: {
        disabled: 'disabled',
        ports: 'ports',
    },
    readable: {
        name: 'name',
    },
};

const registeredMethods = registerdMethods('/ip hotspot service-port', {
    writableFields: servicePortFields.writable,
    readableFields: servicePortFields.readable,
});

class HotspotServicePort {
    set(data) { return registeredMethods.set(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print({ where, detail } = {}) { return registeredMethods.print({ where, detail }); }
}

// Properties: disabled, ports, name (read-only).
export default new HotspotServicePort();
