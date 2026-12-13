import { registerdMethods } from '../../../utils/methods.js';
import { buildQuery } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const hotspotActiveFields = {
    writable: {}, // Active connections are dynamic entries created on user login
    readable: {
        server: 'server',
        user: 'user',
        domain: 'domain',
        address: 'address',
        macAddress: 'mac-address',
        loginBy: 'login-by',
        uptime: 'uptime',
        sessionTimeLeft: 'session-time-left',
        idleTime: 'idle-time',
        idleTimeout: 'idle-timeout',
        keepaliveTimeout: 'keepalive-timeout',
        bytesIn: 'bytes-in',
        bytesOut: 'bytes-out',
        packetsIn: 'packets-in',
        packetsOut: 'packets-out',
        limitBytesIn: 'limit-bytes-in',
        limitBytesOut: 'limit-bytes-out',
        limitBytesTotal: 'limit-bytes-total',
        advertisement: 'advertisement',
        radius: 'radius',
        blocked: 'blocked',
    },
};

const base = registerdMethods('/ip hotspot active', {
    readableFields: hotspotActiveFields.readable,
});

const registeredMethods = {
    ...base,

    login: (data = {}) => {
        const result = checkValidData(data, {
            ip: 'ip',
            macAddress: 'mac-address',
            user: 'user',
            password: 'password',
            domain: 'domain',
        });
        return {
            command: buildQuery('/ip hotspot active login', result.validData),
            error: result.fieldsError,
        };
    },
};

class HotspotActive {
    print({ where, detail } = {}) { return registeredMethods.print({ where, detail }); }
    remove(data = {}) { return registeredMethods.remove(data); }
    login(data = {}) { return registeredMethods.login(data); }
}

export default new HotspotActive();
