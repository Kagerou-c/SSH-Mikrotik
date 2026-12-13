import { registerdMethods } from '../../../../utils/methods.js';

const refreshFields = {
    readable: {
        urlRequests: 'url-requests',
        expired: 'expired',
        heuristic: 'heuristic',
        requestMaxAge: 'request-max-age',
        responseMaxAge: 'response-max-age',
        configMaxFresh: 'config-max-fresh',
        noExpirationInfo: 'no-expiration-info',
        other: 'other',
    },
};

const registeredMethods = registerdMethods('/ip proxy refreshes', {
    readableFields: refreshFields.readable,
});

class ProxyRefreshes {
    print(data = {}) { return registeredMethods.print(data); }
}

export default new ProxyRefreshes();
