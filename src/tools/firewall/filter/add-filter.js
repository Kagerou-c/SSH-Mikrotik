import { registerdMethods } from '../../../utils/methods.js';
import { buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

export const filterFields = {
    // Writable properties — used by add, set
    writable: {
        // Core & Control
        chain: 'chain',
        action: 'action',
        comment: 'comment',
        disabled: 'disabled',
        log: 'log',
        logPrefix: 'log-prefix',
        placeBefore: 'place-before',
        hwOffload: 'hw-offload',

        // General Matchers
        protocol: 'protocol',
        port: 'port',
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        srcPort: 'src-port',
        dstPort: 'dst-port',
        inInterface: 'in-interface',
        outInterface: 'out-interface',
        inBridgePort: 'in-bridge-port',
        outBridgePort: 'out-bridge-port',
        inBridgePortList: 'in-bridge-port-list',
        outBridgePortList: 'out-bridge-port-list',
        inInterfaceList: 'in-interface-list',
        outInterfaceList: 'out-interface-list',

        // Address & Packet Matchers
        srcAddressList: 'src-address-list',
        dstAddressList: 'dst-address-list',
        srcAddressType: 'src-address-type',
        dstAddressType: 'dst-address-type',
        srcMacAddress: 'src-mac-address',
        content: 'content',
        dscp: 'dscp',
        packetMark: 'packet-mark',
        packetSize: 'packet-size',
        tcpFlags: 'tcp-flags',
        tcpMss: 'tcp-mss',
        ttl: 'ttl',
        tlsHost: 'tls-host',
        fragment: 'fragment',
        hopLimit: 'hop-limit',
        icmpOptions: 'icmp-options',
        ipv4Options: 'ipv4-options',
        ipsecPolicy: 'ipsec-policy',
        ipsecPassthrough: 'ipsec-passthrough',
        hotspot: 'hotspot',
        limit: 'limit',
        dstLimit: 'dst-limit',
        nth: 'nth',
        psd: 'psd',
        random: 'random',
        time: 'time',
        priority: 'priority',
        routingTable: 'routing-table',
        routingMark: 'routing-mark',
        perConnectionClassifier: 'per-connection-classifier',

        // Stateful Matchers
        connectionState: 'connection-state',
        connectionNatState: 'connection-nat-state',
        connectionBytes: 'connection-bytes',
        connectionLimit: 'connection-limit',
        connectionMark: 'connection-mark',
        connectionRate: 'connection-rate',
        connectionType: 'connection-type',
        layer7Protocol: 'layer7-protocol',
        p2p: 'p2p',
        realm: 'realm',

        // Action Specific
        rejectWith: 'reject-with',
        addressList: 'address-list',
        addressListTimeout: 'address-list-timeout',
        jumpTarget: 'jump-target',
    },
    // Read-only properties — only for find/where
    readable: {},
};

const findFields = { ...filterFields.writable, ...filterFields.readable };

const baseMethods = registerdMethods('/ip firewall filter', {
    writableFields: filterFields.writable,
    readableFields: filterFields.readable,
});

const registeredMethods = {
    ...baseMethods,

    move: ({ where = {}, destination } = {}) => {
        const currentResult = checkValidData(where, findFields);
        const destinationResult = checkValidData({ destination }, { destination: 'destination' });
        return {
            command: buildQueryFind('/ip firewall filter move', currentResult.validData, destinationResult.validData),
            error: [currentResult.fieldsError, destinationResult.fieldsError].filter(Boolean),
        };
    },

    resetCounters: (data = {}) => {
        const result = checkValidData(data, findFields);
        return {
            command: buildQueryFind('/ip firewall filter reset-counters', result.validData),
            error: result.fieldsError,
        };
    },

    resetCountersAll: () => ({ command: '/ip firewall filter reset-counters-all', error: '' }),
};

class Filter {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    move(data) { return registeredMethods.move(data); }
    resetCounters(data) { return registeredMethods.resetCounters(data); }
    resetCountersAll() { return registeredMethods.resetCountersAll(); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new Filter();

// Backward compat
export const addFilter = (connOrData, maybeData) => {
    const data = maybeData !== undefined ? maybeData : connOrData;
    return registeredMethods.add(data);
};

export const testFilter = (d) => {
    const query = registeredMethods[d?.type] || registeredMethods.add;
    return query(d);
};
