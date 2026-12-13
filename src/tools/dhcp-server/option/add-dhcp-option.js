import { registerdMethods } from '../../../utils/methods.js';

const dhcpOptionFields = {
    writable: {
        code: 'code',
        name: 'name',
        value: 'value',
        force: 'force',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        rawValue: 'raw-value',
    },
};

const registeredMethods = registerdMethods('/ip dhcp-server option', {
    writableFields: dhcpOptionFields.writable,
    readableFields: dhcpOptionFields.readable,
});

class DhcpOption {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new DhcpOption();

// Backward compat
export const addDHCPOption = (data) => registeredMethods.add(data);
export const testDHCPOption = (data) => registeredMethods.add(data);
