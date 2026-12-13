import { buildQuery } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const dnsFields = {
    writable: {
        servers: 'servers',
        useDohServer: 'use-doh-server',
        verifyDohCert: 'verify-doh-cert',
        dohMaxServerConnections: 'doh-max-server-connections',
        dohMaxConcurrentQueries: 'doh-max-concurrent-queries',
        dohTimeout: 'doh-timeout',
        allowRemoteRequests: 'allow-remote-requests',
        maxUdpPacketSize: 'max-udp-packet-size',
        queryServerTimeout: 'query-server-timeout',
        queryTotalTimeout: 'query-total-timeout',
        maxConcurrentQueries: 'max-concurrent-queries',
        maxConcurrentTcpSessions: 'max-concurrent-tcp-sessions',
        cacheSize: 'cache-size',
        cacheMaxTtl: 'cache-max-ttl',
        addressListExtraTime: 'address-list-extra-time',
        vrf: 'vrf',
        mdnsRepeatIfaces: 'mdns-repeat-ifaces',
    },
    readable: {
        servers: 'servers',
        dynamicServers: 'dynamic-servers',
        useDohServer: 'use-doh-server',
        verifyDohCert: 'verify-doh-cert',
        dohMaxServerConnections: 'doh-max-server-connections',
        dohMaxConcurrentQueries: 'doh-max-concurrent-queries',
        dohTimeout: 'doh-timeout',
        allowRemoteRequests: 'allow-remote-requests',
        maxUdpPacketSize: 'max-udp-packet-size',
        queryServerTimeout: 'query-server-timeout',
        queryTotalTimeout: 'query-total-timeout',
        maxConcurrentQueries: 'max-concurrent-queries',
        maxConcurrentTcpSessions: 'max-concurrent-tcp-sessions',
        cacheSize: 'cache-size',
        cacheMaxTtl: 'cache-max-ttl',
        cacheUsed: 'cache-used',
        addressListExtraTime: 'address-list-extra-time',
        vrf: 'vrf',
        mdnsRepeatIfaces: 'mdns-repeat-ifaces',
    },
};

const cacheFields = {
    name: 'name',
    type: 'type',
    data: 'data',
    ttl: 'ttl',
    responsible: 'responsible',
    serial: 'serial',
    refresh: 'refresh',
    retry: 'retry',
    expire: 'expire',
    minimum: 'minimum',
};

const registeredMethods = {
    set: (data) => {
        const result = checkValidData(data, dnsFields.writable);
        return { command: buildQuery('/ip dns set', result.validData), error: result.fieldsError };
    },
    print: ({ detail } = {}) => ({
        command: buildQuery('/ip dns print', {}, false, { detail }),
        error: '',
    }),
    printCache: ({ where = {}, detail } = {}) => {
        const result = checkValidData(where, cacheFields);
        return { command: buildQuery('/ip dns cache print', result.validData, true, { detail }), error: result.fieldsError };
    },
    flushCache: () => ({ command: '/ip dns cache flush', error: '' }),
};

class Dns {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
    printCache(data = {}) { return registeredMethods.printCache(data); }
    flushCache() { return registeredMethods.flushCache(); }
}

// DNS settings are writable except dynamic-servers and cache-used. Cache entries are read-only; flushCache clears dynamic cache records.
export default new Dns();
