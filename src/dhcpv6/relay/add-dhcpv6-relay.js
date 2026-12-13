import { registerdMethods } from '../../../../utils/methods.js';

const dhcpv6RelayFields = {
    writable: {
        name: 'name',
        interface: 'interface',
        dhcpServer: 'dhcp-server',
        disabled: 'disabled',
        comment: 'comment',
        delayThreshold: 'delay-threshold',
        linkAddress: 'link-address',
        dhcpOptions: 'dhcp-options',
        storeRelayedBindings: 'store-relayed-bindings',
    },
    readable: {},
};

const registeredMethods = registerdMethods('/ipv6 dhcp-relay', {
    writableFields: dhcpv6RelayFields.writable,
    readableFields: dhcpv6RelayFields.readable,
});

class Dhcpv6Relay {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new Dhcpv6Relay();

// Backward compat
export const addDHCPV6Relay = (data) => registeredMethods.add(data);
export const testDHCPV6Relay = (data) => registeredMethods.add(data);
