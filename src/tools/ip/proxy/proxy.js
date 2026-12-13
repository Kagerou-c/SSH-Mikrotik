import { buildQuery } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const proxyFields = {
    writable: {
        enabled: 'enabled',
        srcAddress: 'src-address',
        port: 'port',
        anonymous: 'anonymous',
        parentProxy: 'parent-proxy',
        parentProxyPort: 'parent-proxy-port',
        cacheAdministrator: 'cache-administrator',
        maxCacheSize: 'max-cache-size',
        maxCacheObjectSize: 'max-cache-object-size',
        cacheOnDisk: 'cache-on-disk',
        maxClientConnections: 'max-client-connections',
        maxServerConnections: 'max-server-connections',
        maxFreshTime: 'max-fresh-time',
        serializeConnections: 'serialize-connections',
        alwaysFromCache: 'always-from-cache',
        cacheHitDscp: 'cache-hit-dscp',
        cacheDrive: 'cache-drive',
        cachePath: 'cache-path',
    },
    readable: {},
};

const registeredMethods = {
    set: (data = {}) => {
        const result = checkValidData(data, proxyFields.writable);
        return {
            command: buildQuery('/ip proxy set', result.validData),
            error: result.fieldsError,
        };
    },
    print: ({ where = {}, detail = true } = {}) => {
        const result = checkValidData(where, proxyFields.writable);
        return {
            command: buildQuery('/ip proxy print', result.validData, true, { detail }),
            error: result.fieldsError,
        };
    },
};

class Proxy {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Web Proxy global settings follow the MikroTik RouterOS /ip/proxy CLI reference.
export default new Proxy();
