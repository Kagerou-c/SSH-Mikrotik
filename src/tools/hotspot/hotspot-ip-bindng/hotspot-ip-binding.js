import { registerdMethods } from '../../../utils/methods.js';

const hotspotIpBindingFields = {
    writable: {
        server: 'server',
        address: 'address',
        toAddress: 'to-address',
        toAddresses: 'to-address',
        macAddress: 'mac-address',
        MACAddress: 'mac-address',
        type: 'type',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        invalid: 'invalid',
    },
};

const registeredMethods = registerdMethods('/ip hotspot ip-binding', {
    writableFields: hotspotIpBindingFields.writable,
    readableFields: hotspotIpBindingFields.readable,
});

class HotspotIpBinding {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print({ where, detail } = {}) { return registeredMethods.print({ where, detail }); }
}

export default new HotspotIpBinding();
