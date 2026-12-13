import { registerdMethods } from '../../../utils/methods.js';

const dhcpOptionSetFields = {
    writable: {
        name: 'name',
        options: 'options',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {},
};

const registeredMethods = registerdMethods('/ip dhcp-server option sets', {
    writableFields: dhcpOptionSetFields.writable,
    readableFields: dhcpOptionSetFields.readable,
});

class DhcpOptionSet {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new DhcpOptionSet();

// Backward compat
export const addDHCPOptionSet = (data) => registeredMethods.add(data);
export const testDHCPOptionSet = (data) => registeredMethods.add(data);
