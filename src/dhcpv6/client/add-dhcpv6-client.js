import { registerdMethods } from '../../../../utils/methods.js';

const dhcpv6ClientFields = {
    writable: {
        interface: 'interface',
        request: 'request',
        poolName: 'pool-name',
        poolPrefixLength: 'pool-prefix-length',
        addDefaultRoute: 'add-default-route',
        defaultRouteTables: 'default-route-tables',
        usePeerDns: 'use-peer-dns',
        comment: 'comment',
        disabled: 'disabled',
        allowReconfigure: 'allow-reconfigure',
        prefixAddressLists: 'prefix-address-lists',
        prefixHint: 'prefix-hint',
        customDuid: 'custom-duid',
        useInterfaceDuid: 'use-interface-duid',
        validateServerDuid: 'validate-server-duid',
        customIapdId: 'custom-iapd-id',
        customIanaId: 'custom-iana-id',
        script: 'script',
    },
    readable: {
        duid: 'duid',
        dynamic: 'dynamic',
        expiresAfter: 'expires-after',
        invalid: 'invalid',
        primaryDns: 'primary-dns',
        secondaryDns: 'secondary-dns',
        status: 'status',
        gateway: 'gateway',
    },
};

const registeredMethods = registerdMethods('/ipv6 dhcp-client', {
    writableFields: dhcpv6ClientFields.writable,
    readableFields: dhcpv6ClientFields.readable,
});

class Dhcpv6Client {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new Dhcpv6Client();

// Backward compat
export const addDHCPV6Client = (data) => registeredMethods.add(data);
export const testDHCPV6Client = (data) => registeredMethods.add(data);
