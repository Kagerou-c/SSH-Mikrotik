import { buildQuery, buildQueryFind} from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

// Connection tracking table (dynamic active connections)
const connectionFields = {
    writable: {}, // Connections are created dynamically by the kernel
    readable: {
        protocol: 'protocol',
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        srcPort: 'src-port',
        dstPort: 'dst-port',
        replySrcAddress: 'reply-src-address',
        replyDstAddress: 'reply-dst-address',
        replySrcPort: 'reply-src-port',
        replyDstPort: 'reply-dst-port',
        tcpState: 'tcp-state',
        icmpType: 'icmp-type',
        icmpCode: 'icmp-code',
        icmpId: 'icmp-id',
        greProtocol: 'gre-protocol',
        greVersion: 'gre-version',
        greKey: 'gre-key',
        connectionType: 'connection-type',
        connectionMark: 'connection-mark',
        timeout: 'timeout',
        origBytes: 'orig-bytes',
        origPackets: 'orig-packets',
        origFasttrackPackets: 'orig-fasttrack-packets',
        origFasttrackBytes: 'orig-fasttrack-bytes',
        replPackets: 'repl-packets',
        replBytes: 'repl-bytes',
        replFasttrackPackets: 'repl-fasttrack-packets',
        replFasttrackBytes: 'repl-fasttrack-bytes',
        origRate: 'orig-rate',
        replRate: 'repl-rate',
        assured: 'assured',
        confirmed: 'confirmed',
        dying: 'dying',
        fasttrack: 'fasttrack',
        hwOffload: 'hw-offload',
        seenReply: 'seen-reply',
        dynamic: 'dynamic',
    },
};

// Connection tracking configuration settings
const trackingFields = {
    writable: {
        enabled: 'enabled',
        liberalTcpTracking: 'liberal-tcp-tracking',
        looseTcpTracking: 'loose-tcp-tracking',
        tcpSynSentTimeout: 'tcp-syn-sent-timeout',
        tcpSynReceivedTimeout: 'tcp-syn-received-timeout',
        tcpEstablishedTimeout: 'tcp-established-timeout',
        tcpFinWaitTimeout: 'tcp-fin-wait-timeout',
        tcpCloseWaitTimeout: 'tcp-close-wait-timeout',
        tcpLastAckTimeout: 'tcp-last-ack-timeout',
        tcpTimeWaitTimeout: 'tcp-time-wait-timeout',
        tcpCloseTimeout: 'tcp-close-timeout',
        tcpMaxRetransTimeout: 'tcp-max-retrans-timeout',
        tcpUnackedTimeout: 'tcp-unacked-timeout',
        udpTimeout: 'udp-timeout',
        udpStreamTimeout: 'udp-stream-timeout',
        icmpTimeout: 'icmp-timeout',
        genericTimeout: 'generic-timeout',
    },
    readable: {
        activeIpv4: 'active-ipv4',
        activeIpv6: 'active-ipv6',
        maxEntries: 'max-entries',
        totalEntries: 'total-entries',
        totalIp4Entries: 'total-ip4-entries',
        totalIp6Entries: 'total-ip6-entries',
    },
};

const connectionFindFields = { ...connectionFields.writable, ...connectionFields.readable };
const connectionWhereFields = { ...connectionFields.writable, ...connectionFields.readable };
const trackingFindFields = { ...trackingFields.writable, ...trackingFields.readable };

const registeredMethods = {
    print: ({ ipVersion = 'ip', where = {}, detail } = {}) => {
        const menu = ipVersion === 'ipv6' ? '/ipv6 firewall connection' : '/ip firewall connection';
        const result = checkValidData(where, connectionWhereFields);
        return {
            command: buildQuery(`${menu} print`, result.validData,  where = true, {detail }),
            error: result.fieldsError,
        };
    },

    remove: ({ ipVersion = 'ip', ...criteria } = {}) => {
        const menu = ipVersion === 'ipv6' ? '/ipv6 firewall connection' : '/ip firewall connection';
        const result = checkValidData(criteria, connectionFindFields);
        return {
            command: buildQueryFind(`${menu} remove`, result.validData),
            error: result.fieldsError,
        };
    },

    setTracking: ({ ipVersion = 'ip', ...data } = {}) => {
        const menu = ipVersion === 'ipv6' ? '/ipv6 firewall connection tracking' : '/ip firewall connection tracking';
        const result = checkValidData(data, trackingFields.writable);
        return {
            command: buildQuery(`${menu} set`, result.validData),
            error: result.fieldsError,
        };
    },

    printTracking: ({ ipVersion = 'ip', where ={}, detail } = {}) => {
        const menu = ipVersion === 'ipv6' ? '/ipv6 firewall connection tracking' : '/ip firewall connection tracking';
        const result = checkValidData(where, trackingFindFields);
        return {
            command: buildQuery(`${menu} print`, result.validData,  where , {detail }),
            error: result.fieldsError,
        };
    },
};

class FirewallConnection {
    print(data = {}) { return registeredMethods.print(data); }
    remove(data) { return registeredMethods.remove(data); }
    setTracking(data) { return registeredMethods.setTracking(data); }
    printTracking(data = {}) { return registeredMethods.printTracking(data); }
}

export default new FirewallConnection();

// Backward compat
export const connectionConfiguration = (connOrData, maybeData) => {
    const data = maybeData !== undefined ? maybeData : connOrData;
    const type = data?.type;

    if (type === 'print spesifik') {
        const { type: _, ipVersion, ...where } = data;
        return registeredMethods.print({ ipVersion, where });
    }

    if (type === 'print detail') {
        return registeredMethods.printTracking({ ipVersion: data?.ipVersion });
    }

    if (type === 'set') {
        return registeredMethods.setTracking(data);
    }

    if (type === 'remove') {
        const { type: _, ...criteria } = data;
        return registeredMethods.remove(criteria);
    }

    throw new Error(`type '${type}' is not registered`);
};
