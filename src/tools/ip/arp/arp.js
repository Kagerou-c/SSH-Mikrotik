import { registerdMethods } from '../../../utils/methods.js';

const arpFields = {
    writable: {
        address: 'address',
        macAddress: 'mac-address',
        interface: 'interface',
        published: 'published',
        disabled: 'disabled',
    },
    readable: {
        complete: 'complete',
        dhcp: 'dhcp',
        dynamic: 'dynamic',
        invalid: 'invalid',
        status: 'status',
        vrf: 'vrf',
    },
};

const registeredMethods = registerdMethods('/ip arp', {
    writableFields: arpFields.writable,
    readableFields: arpFields.readable,
});

class Arp {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Writable/static-entry fields: address, mac-address, interface, published, disabled.
// Read-only/runtime fields: complete, dhcp, dynamic, invalid, status, vrf.
export default new Arp();
