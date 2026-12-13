import { registerdMethods } from '../../../utils/methods.js';
import { buildQuery } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const hotspotServerFields = {
    writable: {
        name: 'name',
        nameServer: 'name',
        interface: 'interface',
        Interface: 'interface',
        addressPool: 'address-pool',
        profile: 'profile',
        idleTimeout: 'idle-timeout',
        keepaliveTimeout: 'keepalive-timeout',
        loginTimeout: 'login-timeout',
        addressesPerMAC: 'addresses-per-mac',
        disabled: 'disabled',
        comment: 'comment',
    },
    readable: {
        invalid: 'invalid',
        https: 'https',
        ipOfDnsName: 'ip-of-dns-name',
        proxyStatus: 'proxy-status',
        bytesIn: 'bytes-in',
        bytesOut: 'bytes-out',
        packetsIn: 'packets-in',
        packetsOut: 'packets-out',
        uptime: 'uptime',
    },
};

const base = registerdMethods('/ip hotspot', {
    writableFields: hotspotServerFields.writable,
    readableFields: hotspotServerFields.readable,
});

const registeredMethods = {
    ...base,

    setup: (data = {}) => {
        const result = checkValidData(data, {
            interface: 'interface',
            address: 'address',
            masq: 'masq',
            pool: 'pool',
            sslCert: 'ssl-cert',
            passphrase: 'passphrase',
            smtpServer: 'smtp-server',
            useDnsCache: 'use-dnscache',
            dnsServer: 'dns-server',
            dnsName: 'dns-name',
            username: 'username',
            password: 'password',
        });
        return {
            command: buildQuery('/ip hotspot setup', result.validData),
            error: result.fieldsError,
        };
    },

    resetHtml: () => ({ command: '/ip hotspot reset-html', error: '' }),
};

class HotspotServer {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print({ where, detail } = {}) { return registeredMethods.print({ where, detail }); }
    setup(data = {}) { return registeredMethods.setup(data); }
    resetHtml() { return registeredMethods.resetHtml(); }
}

export default new HotspotServer();
