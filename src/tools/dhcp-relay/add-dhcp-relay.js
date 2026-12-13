import { registerdMethods } from '../../utils/methods.js';

const dhcpRelayFields = {
    writable: {
        name: 'name',
        interface: 'interface',
        dhcpServerVrf: 'dhcp-server-vrf',
        dhcpServer: 'dhcp-server',
        delayThreshold: 'delay-threshold',
        localAddress: 'local-address',
        addRelayInfo: 'add-relay-info',
        relayInfoRemoteId: 'relay-info-remote-id',
        localAddressAsSrcIp: 'local-address-as-src-ip',
        disabled: 'disabled',
    },
    readable: {
        invalid: 'invalid',
    },
};

const registeredMethods = registerdMethods('/ip dhcp-relay', {
    writableFields: dhcpRelayFields.writable,
    readableFields: dhcpRelayFields.readable,
});

class DhcpRelay {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new DhcpRelay();

// Backward compat
export const addDHCPRelay = (data) => registeredMethods.add(data);
export const testDHCPRelay = (data) => registeredMethods.add(data);
