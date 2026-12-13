import { registerdMethods } from '../../../../utils/methods.js';

const lookupFields = {
    readable: {
        successes: 'successes',
        notFound: 'not-found',
        denied: 'denied',
        expired: 'expired',
        nonCacheable: 'non-cacheable',
        noExpirationInfo: 'no-expiration-info',
    },
};

const registeredMethods = registerdMethods('/ip proxy lookups', {
    readableFields: lookupFields.readable,
});

class ProxyLookups {
    print(data = {}) { return registeredMethods.print(data); }
}

export default new ProxyLookups();
