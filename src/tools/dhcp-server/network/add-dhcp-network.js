import { registerdMethods } from '../../../utils/methods.js';

const dhcpNetworkFields = {
    writable: {
        address: 'address',
        gateway: 'gateway',
        netmask: 'netmask',
        domain: 'domain',
        disabled: 'disabled',
        dnsServer: 'dns-server',
        dnsNone: 'dns-none',
        ntpServer: 'ntp-server',
        ntpNone: 'ntp-none',
        winsServer: 'wins-server',
        bootFileName: 'boot-file-name',
        nextServer: 'next-server',
        capsManager: 'caps-manager',
        dhcpOption: 'dhcp-option',
        dhcpOptionSet: 'dhcp-option-set',
    },
    readable: {
        dynamic: 'dynamic',
    },
};

const registeredMethods = registerdMethods('/ip dhcp-server network', {
    writableFields: dhcpNetworkFields.writable,
    readableFields: dhcpNetworkFields.readable,
});

class DhcpNetwork {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new DhcpNetwork();

// Backward compat
export const addDHCPNetwork = (data) => registeredMethods.add(data);
export const testDHCPNetwork = (data) => registeredMethods.add(data);
