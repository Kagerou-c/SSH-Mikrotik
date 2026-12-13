import { registerdMethods } from '../../../utils/methods.js';
import { buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const hotspotHostFields = {
    writable: {}, // Host entries are created dynamically by the ARP/DHCP/Hotspot engine
    readable: {
        macAddress: 'mac-address',
        address: 'address',
        toAddress: 'to-address',
        server: 'server',
        bridgePort: 'bridge-port',
        comment: 'comment',
        bytesIn: 'bytes-in',
        bytesOut: 'bytes-out',
        packetsIn: 'packets-in',
        packetsOut: 'packets-out',
        uptime: 'uptime',
        idleTime: 'idle-time',
        idleTimeout: 'idle-timeout',
        keepaliveTimeout: 'keepalive-timeout',
        hostDeadTime: 'host-dead-time',
        authorized: 'authorized',
        bypassed: 'bypassed',
        vlanId: 'vlan-id',
        httpProxy: 'http-proxy',
        foundBy: 'found-by',
        static: 'static',
        dhcp: 'dhcp',
        dynamic: 'dynamic',
    },
};

const findFields = { ...hotspotHostFields.readable };

const base = registerdMethods('/ip hotspot host', {
    readableFields: hotspotHostFields.readable,
});

const registeredMethods = {
    ...base,

    makeBinding: ({ where = {}, type, comment } = {}) => {
        const hostResult = checkValidData(where, findFields);
        const optionsResult = checkValidData({ type, comment }, {
            type: 'type',
            comment: 'comment',
        });
        return {
            command: buildQueryFind('/ip hotspot host make-binding', hostResult.validData, optionsResult.validData),
            error: [hostResult.fieldsError, optionsResult.fieldsError].filter(Boolean),
        };
    },
};

class HotspotHost {
    print({ where, detail } = {}) { return registeredMethods.print({ where, detail }); }
    remove(data = {}) { return registeredMethods.remove(data); }
    makeBinding({ where, type, comment } = {}) { return registeredMethods.makeBinding({ where, type, comment }); }
}

export default new HotspotHost();
