import { registerdMethods } from '../../../utils/methods.js';
import { buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const natFields = {
    // Writable properties — used by add, set
    writable: {
        chain: 'chain',
        action: 'action',
        protocol: 'protocol',
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        srcPort: 'src-port',
        dstPort: 'dst-port',
        port: 'port',
        inInterface: 'in-interface',
        outInterface: 'out-interface',
        inInterfaceList: 'in-interface-list',
        outInterfaceList: 'out-interface-list',
        inBridgePort: 'in-bridge-port',
        outBridgePort: 'out-bridge-port',
        inBridgePortList: 'in-bridge-port-list',
        outBridgePortList: 'out-bridge-port-list',
        srcAddressList: 'src-address-list',
        dstAddressList: 'dst-address-list',
        srcAddressType: 'src-address-type',
        dstAddressType: 'dst-address-type',
        srcMacAddress: 'src-mac-address',
        connectionState: 'connection-state',
        connectionNatState: 'connection-nat-state',
        connectionMark: 'connection-mark',
        packetMark: 'packet-mark',
        routingTable: 'routing-table',
        connectionBytes: 'connection-bytes',
        connectionRate: 'connection-rate',
        connectionLimit: 'connection-limit',
        connectionType: 'connection-type',
        routingMark: 'routing-mark',
        tcpFlags: 'tcp-flags',
        tcpMss: 'tcp-mss',
        tlsHost: 'tls-host',
        icmpOptions: 'icmp-options',
        ipv4Options: 'ipv4-options',
        ipsecPolicy: 'ipsec-policy',
        content: 'content',
        packetSize: 'packet-size',
        dscp: 'dscp',
        tos: 'tos',
        priority: 'priority',
        ingressPriority: 'ingress-priority',
        ttl: 'ttl',
        realm: 'realm',
        p2p: 'p2p',
        layer7Protocol: 'layer7-protocol',
        perConnectionClassifier: 'per-connection-classifier',
        nth: 'nth',
        addressList: 'address-list',
        addressListTimeout: 'address-list-timeout',
        jumpTarget: 'jump-target',
        limit: 'limit',
        dstLimit: 'dst-limit',
        time: 'time',
        random: 'random',
        psd: 'psd',
        hotspot: 'hotspot',
        fragment: 'fragment',
        sameNotByDst: 'same-not-by-dst',
        randomizePort: 'randomize-port',
        socks5Server: 'socks5-server',
        socks5Port: 'socks5-port',
        socksifyService: 'socksify-service',
        toAddresses: 'to-addresses',
        toAddress: 'to-addresses', // alias
        toPorts: 'to-ports',
        toPort: 'to-ports', // alias
        log: 'log',
        logPrefix: 'log-prefix',
        comment: 'comment',
        disabled: 'disabled',
        placeBefore: 'place-before',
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

const findFields = { ...natFields.writable, ...natFields.readable };

const baseMethods = registerdMethods('/ip firewall nat', {
    writableFields: natFields.writable,
    readableFields: natFields.readable,
});

const registeredMethods = {
    ...baseMethods,

    move: ({ where = {}, destination } = {}) => {
        const currentResult = checkValidData(where, findFields);
        const destinationResult = checkValidData({ destination }, { destination: 'destination' });
        return {
            command: buildQueryFind('/ip firewall nat move', currentResult.validData, destinationResult.validData),
            error: [currentResult.fieldsError, destinationResult.fieldsError].filter(Boolean),
        };
    },

    resetCounters: (data = {}) => {
        const result = checkValidData(data, findFields);
        return {
            command: buildQueryFind('/ip firewall nat reset-counters', result.validData),
            error: result.fieldsError,
        };
    },

    resetCountersAll: () => ({ command: '/ip firewall nat reset-counters-all', error: '' }),
};

class Nat {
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

export default new Nat();

// Backward compat
export const addNAT = (connOrData, maybeData) => {
    const data = maybeData !== undefined ? maybeData : connOrData;
    return registeredMethods.add(data);
};

export const testNAT = (d) => {
    const query = registeredMethods[d?.type] || registeredMethods.add;
    return query(d);
};
