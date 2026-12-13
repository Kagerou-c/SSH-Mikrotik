import { registerdMethods } from '../../../utils/methods.js';

const dhcpAlertFields = {
    writable: {
        interface: 'interface',
        validServer: 'valid-server',
        alertTimeout: 'alert-timeout',
        onAlert: 'on-alert',
    },
    readable: {
        unknownServer: 'unknown-server',
    },
};

const registeredMethods = registerdMethods('/ip dhcp-server alert', {
    writableFields: dhcpAlertFields.writable,
    readableFields: dhcpAlertFields.readable,
});

class DhcpAlert {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new DhcpAlert();

// Backward compat
export const addDHCPAlert = (data) => registeredMethods.add(data);
export const testDHCPAlert = (data) => registeredMethods.add(data);
