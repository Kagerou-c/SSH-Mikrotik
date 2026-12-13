import { registerdMethods } from '../../../utils/methods.js';

const dhcpLeaseFields = {
    writable: {
        address: 'address',
        server: 'server',
        macAddress: 'mac-address',
        clientId: 'client-id',
        hostName: 'host-name',
        leaseTime: 'lease-time',
        comment: 'comment',
        disabled: 'disabled',
        addressList: 'address-list',
        blockAccess: 'block-access',
        alwaysBroadcast: 'always-broadcast',
        allowDualStackQueue: 'allow-dual-stack-queue',
        agentCircuitId: 'agent-circuit-id',
        agentRemoteId: 'agent-remote-id',
        dhcpOption: 'dhcp-option',
        dhcpOptionSet: 'dhcp-option-set',
        insertQueueBefore: 'insert-queue-before',
        parentQueue: 'parent-queue',
        queueType: 'queue-type',
        rateLimit: 'rate-limit',
        routes: 'routes',
        useSrcMac: 'use-src-mac',
    },
    readable: {
        dynamic: 'dynamic',
        status: 'status',
        expiresAfter: 'expires-after',
        lastSeen: 'last-seen',
        activeAddress: 'active-address',
        activeMacAddress: 'active-mac-address',
        activeClientId: 'active-client-id',
        activeServer: 'active-server',
        activeHostName: 'active-host-name',
    },
};

const registeredMethods = registerdMethods('/ip dhcp-server lease', {
    writableFields: dhcpLeaseFields.writable,
    readableFields: dhcpLeaseFields.readable,
});

class DhcpLease {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new DhcpLease();

// Backward compat
export const addDHCPLease = (data) => registeredMethods.add(data);
export const testDHCPLease = (data) => registeredMethods.add(data);
