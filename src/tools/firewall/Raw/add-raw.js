import { registerdMethods } from '../../../utils/methods.js';
import { buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const rawFields = {
    // Writable properties — used by add, set
    writable: {
        chain: 'chain',
        action: 'action',
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        protocol: 'protocol',
        dstPort: 'dst-port',
        srcPort: 'src-port',
        port: 'port',
        anyPort: 'port', // alias
        inInterface: 'in-interface',
        outInterface: 'out-interface',
        inBridgePort: 'in-bridge-port',
        outBridgePort: 'out-bridge-port',
        inInterfaceList: 'in-interface-list',
        outInterfaceList: 'out-interface-list',
        inBridgePortList: 'in-bridge-port-list',
        outBridgePortList: 'out-bridge-port-list',
        srcAddressList: 'src-address-list',
        dstAddressList: 'dst-address-list',
        srcAddressType: 'src-address-type',
        dstAddressType: 'dst-address-type',
        packetMark: 'packet-mark',
        content: 'content',
        perConnectionClassifier: 'per-connection-classifier',
        srcMacAddress: 'src-mac-address',
        ipsecPolicy: 'ipsec-policy',
        ingressPriority: 'ingress-priority',
        priority: 'priority',
        dscp: 'dscp',
        tos: 'tos',
        tcpMss: 'tcp-mss',
        packetSize: 'packet-size',
        random: 'random',
        tcpFlags: 'tcp-flags',
        icmpOptions: 'icmp-options',
        ipv4Options: 'ipv4-options',
        ttl: 'ttl',
        dstLimit: 'dst-limit',
        limit: 'limit',
        time: 'time',
        nth: 'nth',
        psd: 'psd',
        tlsHost: 'tls-host',
        comment: 'comment',
        disabled: 'disabled',
        log: 'log',
        logPrefix: 'log-prefix',
        addressList: 'address-list',
        addressListTimeout: 'address-list-timeout',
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

const findFields = { ...rawFields.writable, ...rawFields.readable };

const baseMethods = registerdMethods('/ip firewall raw', {
    writableFields: rawFields.writable,
    readableFields: rawFields.readable,
});

const registeredMethods = {
    ...baseMethods,

    move: ({ where = {}, destination } = {}) => {
        const currentResult = checkValidData(where, findFields);
        const destinationResult = checkValidData({ destination }, { destination: 'destination' });
        return {
            command: buildQueryFind('/ip firewall raw move', currentResult.validData, destinationResult.validData),
            error: [currentResult.fieldsError, destinationResult.fieldsError].filter(Boolean),
        };
    },

    resetCounters: (data = {}) => {
        const result = checkValidData(data, findFields);
        return {
            command: buildQueryFind('/ip firewall raw reset-counters', result.validData),
            error: result.fieldsError,
        };
    },

    resetCountersAll: () => ({ command: '/ip firewall raw reset-counters-all', error: '' }),
};

class RawFirewall {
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

export default new RawFirewall();

// Backward compat
export const addRaw = (connOrData, maybeData) => {
    const data = maybeData !== undefined ? maybeData : connOrData;
    return registeredMethods.add(data);
};

export const testRaw = (d) => {
    const query = registeredMethods[d?.type] || registeredMethods.add;
    return query(d);
};
