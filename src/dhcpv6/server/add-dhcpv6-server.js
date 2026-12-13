import { registerdMethods } from '../../../../utils/methods.js';

const dhcpv6ServerFields = {
    writable: {
        name: 'name',
        interface: 'interface',
        addressPool: 'address-pool',
        prefixPool: 'prefix-pool',
        leaseTime: 'lease-time',
        disabled: 'disabled',
        addressLists: 'address-lists',
        addressList: 'address-list',
        dhcpOption: 'dhcp-option',
        allowDualStackQueue: 'allow-dual-stack-queue',
        preference: 'preference',
        rapidCommit: 'rapid-commit',
        routeDistance: 'route-distance',
        useRadius: 'use-radius',
        useReconfigure: 'use-reconfigure',
        ignoreIaNaBindings: 'ignore-ia-na-bindings',
        insertQueueBefore: 'insert-queue-before',
        parentQueue: 'parent-queue',
        bindingScript: 'binding-script',
    },
    readable: {
        dynamic: 'dynamic',
        invalid: 'invalid',
    },
};

const registeredMethods = registerdMethods('/ipv6 dhcp-server', {
    writableFields: dhcpv6ServerFields.writable,
    readableFields: dhcpv6ServerFields.readable,
});

class Dhcpv6Server {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new Dhcpv6Server();

// Backward compat
export const addDHCPV6Server = (data) => registeredMethods.add(data);
export const testDHCPV6Server = (data) => registeredMethods.add(data);
