import { registerdMethods } from '../../../utils/methods.js';

const bridgeMdbFields = {
    writable: {
        group: 'group',
        interface: 'interface',
        bridge: 'bridge',
        vid: 'vid',
        disabled: 'disabled',
    },
    readable: {
        group: 'group',
        interface: 'interface',
        bridge: 'bridge',
        vid: 'vid',
        onInterface: 'on-interface',
        disabled: 'disabled',
        invalid: 'invalid',
        dynamic: 'dynamic',
    },
};

const registeredMethods = registerdMethods('/interface bridge mdb', {
    writableFields: bridgeMdbFields.writable,
    readableFields: bridgeMdbFields.readable,
});

class BridgeMdb {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Static entry fields: group, interface, bridge, vid, disabled. Dynamic entries are learned and read via print.
// Read-only/runtime fields: on-interface, invalid, dynamic. Static MDB entries require RouterOS 7.7+.
export default new BridgeMdb();
