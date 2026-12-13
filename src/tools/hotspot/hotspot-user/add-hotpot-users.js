import { registerdMethods } from '../../../utils/methods.js';
import { buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const hotspotUserFields = {
    writable: {
        server: 'server',
        name: 'name',
        password: 'password',
        otpSecret: 'otp-secret',
        address: 'address',
        macAddress: 'mac-address',
        MACAddress: 'mac-address',
        profile: 'profile',
        routes: 'routes',
        email: 'email',
        limitUptime: 'limit-uptime',
        limitBytesOut: 'limit-bytes-out',
        limitBytesIn: 'limit-bytes-in',
        limitBytesTotal: 'limit-bytes-total',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        uptime: 'uptime',
        bytesIn: 'bytes-in',
        bytesOut: 'bytes-out',
        packetsIn: 'packets-in',
        packetsOut: 'packets-out',
        dynamic: 'dynamic',
        invalid: 'invalid',
    },
};

const findFields = { ...hotspotUserFields.writable, ...hotspotUserFields.readable };

const base = registerdMethods('/ip hotspot user', {
    writableFields: hotspotUserFields.writable,
    readableFields: hotspotUserFields.readable,
});

const registeredMethods = {
    ...base,

    resetCounters: (data) => {
        const result = checkValidData(data, findFields);
        return {
            command: buildQueryFind('/ip hotspot user reset-counters', result.validData),
            error: result.fieldsError,
        };
    },
};

class HotspotUser {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    resetCounters(data) { return registeredMethods.resetCounters(data); }
    print({ where, detail } = {}) { return registeredMethods.print({ where, detail }); }
}

export default new HotspotUser();
