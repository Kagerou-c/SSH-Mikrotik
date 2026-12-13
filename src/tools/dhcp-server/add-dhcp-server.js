import { registerdMethods } from '../../../utils/methods.js';

const dhcpServerFields = {
    writable: {
        name: 'name',
        interface: 'interface',
        addressPool: 'address-pool',
        addressLists: 'address-lists',
        leaseTime: 'lease-time',
        disabled: 'disabled',
        comment: 'comment',
        addArp: 'add-arp',
        addDnsEntries: 'add-dns-entries',
        addDnsEntriesSuffix: 'add-dns-entries-suffix',
        alwaysBroadcast: 'always-broadcast',
        allowDualStackQueue: 'allow-dual-stack-queue',
        authoritative: 'authoritative',
        bootpLeaseTime: 'bootp-lease-time',
        bootpSupport: 'bootp-support',
        clientMacLimit: 'client-mac-limit',
        conflictDetection: 'conflict-detection',
        delayThreshold: 'delay-threshold',
        dhcpOptionSet: 'dhcp-option-set',
        dynamicLeaseIdentifiers: 'dynamic-lease-identifiers',
        insertQueueBefore: 'insert-queue-before',
        parentQueue: 'parent-queue',
        relay: 'relay',
        serverAddress: 'server-address',
        leaseScript: 'lease-script',
        useFramedAsClassless: 'use-framed-as-classless',
        useRadius: 'use-radius',
        supportBroadbandTr101: 'support-broadband-tr101',
        useReconfigure: 'use-reconfigure',
        ipv6OnlyPreferred: 'ipv6-only-preferred',
    },
    readable: {
        dynamic: 'dynamic',
        invalid: 'invalid',
    },
};

const registeredMethods = registerdMethods('/ip dhcp-server', {
    writableFields: dhcpServerFields.writable,
    readableFields: dhcpServerFields.readable,
});

class DhcpServer {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new DhcpServer();

// Backward compat
export const addDHCPServer = (data) => registeredMethods.add(data);
export const testDHCPServer = (data) => registeredMethods.add(data);
