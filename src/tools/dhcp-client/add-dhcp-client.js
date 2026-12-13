import { registerdMethods } from '../../utils/methods.js';

const dhcpClientFields = {
    writable: {
        interface: 'interface',
        name: 'name',
        addDefaultRoute: 'add-default-route',
        defaultRouteDistance: 'default-route-distance',
        defaultRouteTables: 'default-route-tables',
        checkGateway: 'check-gateway',
        usePeerDns: 'use-peer-dns',
        usePeerNtp: 'use-peer-ntp',
        disabled: 'disabled',
        comment: 'comment',
        allowReconfigure: 'allow-reconfigure',
        dscp: 'dscp',
        useBroadcast: 'use-broadcast',
        vlanPriority: 'vlan-priority',
        dhcpOptions: 'dhcp-options',
        script: 'script',
    },
    readable: {
        dynamic: 'dynamic',
        invalid: 'invalid',
        customSourceMacAddress: 'custom-source-mac-address',
        customHostnameSuffix: 'custom-hostname-suffix',
        status: 'status',
        address: 'address',
        netmask: 'netmask',
        gateway: 'gateway',
        dhcpServer: 'dhcp-server',
        primaryDns: 'primary-dns',
        secondaryDns: 'secondary-dns',
        primaryNtp: 'primary-ntp',
        secondaryNtp: 'secondary-ntp',
        cmrAddress: 'cmr-address',
        capsManagers: 'caps-managers',
        reconfigureKey: 'reconfigure-key',
        reconfigureLastCounter: 'reconfigure-last-counter',
        expiresAfter: 'expires-after',
    },
};

const registeredMethods = registerdMethods('/ip dhcp-client', {
    writableFields: dhcpClientFields.writable,
    readableFields: dhcpClientFields.readable,
});

class DhcpClient {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new DhcpClient();

// Backward compat
export const addDHCPClient = (data) => registeredMethods.add(data);
export const testDHCPClient = (data) => registeredMethods.add(data);
