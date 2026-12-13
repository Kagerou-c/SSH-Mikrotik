import { registerdMethods } from '../../../utils/methods.js';
import { buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const mangleFields = {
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

        // Stateless Matchers
        protocol: 'protocol',
        port: 'port',
        anyPort: 'port', // alias
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        srcPort: 'src-port',
        dstPort: 'dst-port',
        inInterface: 'in-interface',
        outInterface: 'out-interface',
        inInterfaceList: 'in-interface-list',
        outInterfaceList: 'out-interface-list',
        inBridgePort: 'in-bridge-port',
        outBridgePort: 'out-bridge-port',
        inBridgePortList: 'in-bridge-port-list',
        outBridgePortList: 'out-bridge-port-list',

        // Advanced Characteristics
        srcAddressList: 'src-address-list',
        dstAddressList: 'dst-address-list',
        srcAddressType: 'src-address-type',
        dstAddressType: 'dst-address-type',
        srcMacAddress: 'src-mac-address',
        perConnectionClassifier: 'per-connection-classifier',
        layer7Protocol: 'layer7-protocol',
        content: 'content',
        packetSize: 'packet-size',
        ipv4Options: 'ipv4-options',
        ttl: 'ttl',
        dscp: 'dscp',
        tos: 'tos',
        tcpFlags: 'tcp-flags',
        tcpMss: 'tcp-mss',
        ipsecPolicy: 'ipsec-policy',
        ipSecPolicy: 'ipsec-policy', // alias
        tlsHost: 'tls-host',
        fragment: 'fragment',
        time: 'time',
        connectionLimit: 'connection-limit',
        limit: 'limit',
        dstLimit: 'dst-limit',
        nth: 'nth',
        psd: 'psd',
        hotspot: 'hotspot',
        priority: 'priority',
        realm: 'realm',

        // Stateful Matchers
        connectionState: 'connection-state',
        connectionNatState: 'connection-nat-state',
        connectionBytes: 'connection-bytes',
        connectionRate: 'connection-rate',
        connectionMark: 'connection-mark',
        packetMark: 'packet-mark',
        routingMark: 'routing-mark',
        routingTable: 'routing-table',

        // Actions & Modifications
        newConnectionMark: 'new-connection-mark',
        newPacketMark: 'new-packet-mark',
        newRoutingMark: 'new-routing-mark',
        newDscp: 'new-dscp',
        newMss: 'new-mss',
        newTtl: 'new-ttl',
        newPriority: 'new-priority',
        passthrough: 'passthrough',
        addressList: 'address-list',
        addressListTimeout: 'address-list-timeout',
        jumpTarget: 'jump-target',
        sniffTarget: 'sniff-target',
        sniffTargetPort: 'sniff-target-port',
        sniffId: 'sniff-id',
        routeDst: 'route-dst',
    },
    // Read-only properties — only for find/where
    readable: {
        bytes: 'bytes',
        packets: 'packets',
        dynamic: 'dynamic',
        invalid: 'invalid',
        inactive: 'inactive',
    },
};

const findFields = { ...mangleFields.writable, ...mangleFields.readable };

const baseMethods = registerdMethods('/ip firewall mangle', {
    writableFields: mangleFields.writable,
    readableFields: mangleFields.readable,
});

const registeredMethods = {
    ...baseMethods,

    move: ({ where = {}, destination } = {}) => {
        const currentResult = checkValidData(where, findFields);
        const destinationResult = checkValidData({ destination }, { destination: 'destination' });
        return {
            command: buildQueryFind('/ip firewall mangle move', currentResult.validData, destinationResult.validData),
            error: [currentResult.fieldsError, destinationResult.fieldsError].filter(Boolean),
        };
    },

    resetCounters: (data = {}) => {
        const result = checkValidData(data, findFields);
        return {
            command: buildQueryFind('/ip firewall mangle reset-counters', result.validData),
            error: result.fieldsError,
        };
    },

    resetCountersAll: () => ({ command: '/ip firewall mangle reset-counters-all', error: '' }),
};

class Mangle {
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

export default new Mangle();

// Backward compat
export const addMangle = (connOrData, maybeData) => {
    const data = maybeData !== undefined ? maybeData : connOrData;
    return registeredMethods.add(data);
};

export const testMangle = (d) => {
    const query = registeredMethods[d?.type] || registeredMethods.add;
    return query(d);
};
