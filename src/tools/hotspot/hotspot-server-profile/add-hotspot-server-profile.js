import { registerdMethods } from '../../../utils/methods.js';

const hotspotProfileFields = {
    writable: {
        name: 'name',
        hotspotAddress: 'hotspot-address',
        dnsName: 'dns-name',
        htmlDirectory: 'html-directory',
        htmlDirectoryOverride: 'html-directory-override',
        installHotspotQueue: 'install-hotspot-queue',
        HTMLDirectoryOverride: 'html-directory-override',
        rateLimit: 'rate-limit',
        reteLimit: 'rate-limit',
        httpProxy: 'http-proxy',
        HTTPProxy: 'http-proxy',
        httpPriority: 'http-priority',
        HTTPPriority: 'http-priority',
        smtpServer: 'smtp-server',
        SMTPServer: 'smtp-server',
        loginBy: 'login-by',
        loginByMAC: 'login-by-mac',
        loginByHTTPCHAP: 'login-by-http-chap',
        loginByHTTPPap: 'login-by-http-pap',
        loginByMACCookie: 'login-by-mac-cookie',
        loginByCookie: 'login-by-cookie',
        loginByHTTPS: 'login-by-https',
        loginByTrial: 'login-by-trial',
        macAuthMode: 'mac-auth-mode',
        MACAuthMode: 'mac-auth-mode',
        macAuthPassword: 'mac-auth-password',
        MACAuthPassword: 'mac-auth-password',
        httpCookieLifetime: 'http-cookie-lifetime',
        HTTPCookieLifetime: 'http-cookie-lifetime',
        sslCertificate: 'ssl-certificate',
        SSLCertificate: 'ssl-certificate',
        splitUserDomain: 'split-user-domain',
        trialUptimeLimit: 'trial-uptime-limit',
        trialUptimeReset: 'trial-uptime-reset',
        trialUserProfile: 'trial-user-profile',
        useRadius: 'use-radius',
        radius: 'use-radius',
        defaultDomain: 'default-domain',
        locationId: 'location-id',
        LocationID: 'location-id',
        locationName: 'location-name',
        LocationName: 'location-name',
        macFormat: 'mac-format',
        MACFormat: 'mac-format',
        radiusAccounting: 'radius-accounting',
        accounting: 'radius-accounting',
        radiusInterimUpdate: 'radius-interim-update',
        interimUpdate: 'radius-interim-update',
        nasPortType: 'nas-port-type',
        NASPortType: 'nas-port-type',
        radiusDefaultDomain: 'radius-default-domain',
        radiusMacFormat: 'radius-mac-format',
    },
    readable: {
        invalid: 'invalid',
    },
};

const registeredMethods = registerdMethods('/ip hotspot profile', {
    writableFields: hotspotProfileFields.writable,
    readableFields: hotspotProfileFields.readable,
});

class HotspotServerProfile {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print({ where, detail } = {}) { return registeredMethods.print({ where, detail }); }
}

export default new HotspotServerProfile();
