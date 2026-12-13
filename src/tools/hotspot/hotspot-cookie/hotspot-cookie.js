import { registerdMethods } from '../../../utils/methods.js';

const hotspotCookieFields = {
    writable: {}, // Cookies are dynamically generated upon user authentication
    readable: {
        macCookie: 'mac-cookie',
        user: 'user',
        macAddress: 'mac-address',
        domain: 'domain',
        expiresIn: 'expires-in',
    },
};

const registeredMethods = registerdMethods('/ip hotspot cookie', {
    readableFields: hotspotCookieFields.readable,
});

class HotspotCookie {
    print({ where, detail } = {}) { return registeredMethods.print({ where, detail }); }
    remove(data = {}) { return registeredMethods.remove(data); }
}

export default new HotspotCookie();
