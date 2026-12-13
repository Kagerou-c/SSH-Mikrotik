import { registerdMethods } from '../../../utils/methods.js';

const dhcpMatcherFields = {
    writable: {
        name: 'name',
        server: 'server',
        code: 'code',
        value: 'value',
        addressPool: 'address-pool',
        matchingType: 'matching-type',
        optionSet: 'option-set',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {},
};

const registeredMethods = registerdMethods('/ip dhcp-server matcher', {
    writableFields: dhcpMatcherFields.writable,
    readableFields: dhcpMatcherFields.readable,
});

class DhcpMatcher {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new DhcpMatcher();

// Backward compat
export const addDHCPMatcher = (data) => registeredMethods.add(data);
export const testDHCPMatcher = (data) => registeredMethods.add(data);
