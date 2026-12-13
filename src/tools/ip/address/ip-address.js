import { registerdMethods } from '../../../utils/methods.js';

const ipFields = {
    // Writable properties — used by add, set
    writable: {
        address: 'address',
        interface: 'interface',
        network: 'network',
        netmask: 'netmask',
        broadcast: 'broadcast',
        disabled: 'disabled',
        comment: 'comment',
    },
    // Read-only properties — only for find/where
    readable: {
        actualInterface: 'actual-interface',
        vrf: 'vrf',
        dynamic: 'dynamic',
        invalid: 'invalid',
        slave: 'slave',
    },
};

const registeredMethods = registerdMethods('/ip address', {
    writableFields: ipFields.writable,
    readableFields: ipFields.readable,
});

class ipAddress {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new ipAddress();

// Backward compat
export const addIp = (data) => registeredMethods.add(data);
export const testIPAddress = (d) => {
    const query = registeredMethods[d.type];
    if (!query) throw new Error('invalid data');
    return query(d);
};
