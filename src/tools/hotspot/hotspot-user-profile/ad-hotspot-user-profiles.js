import { registerdMethods } from '../../../utils/methods.js';

const hotspotUserProfileFields = {
    writable: {
        name: 'name',
        addressPool: 'address-pool',
        sessionTimeout: 'session-timeout',
        idleTimeout: 'idle-timeout',
        keepaliveTimeout: 'keepalive-timeout',
        keepAliveTimeout: 'keepalive-timeout',
        statusAutorefresh: 'status-autorefresh',
        sharedUsers: 'shared-users',
        rateLimit: 'rate-limit',
        addMacCookie: 'add-mac-cookie',
        addMACCookie: 'add-mac-cookie',
        onLogin: 'on-login',
        onLogout: 'on-logout',
        advertise: 'advertise',
        advertiseUrl: 'advertise-url',
        advertiseInterval: 'advertise-interval',
        advertiseTimeout: 'advertise-timeout',
        addressList: 'address-list',
        incomingFilter: 'incoming-filter',
        outgoingFilter: 'outgoing-filter',
        incomingPacketMark: 'incoming-packet-mark',
        outgoingPacketMark: 'outgoing-packet-mark',
        openStatusPage: 'open-status-page',
        transparentProxy: 'transparent-proxy',
        insertQueueBefore: 'insert-queue-before',
        parentQueue: 'parent-queue',
        queueType: 'queue-type',
        disabled: 'disabled',
        comment: 'comment',
    },
    readable: {
        invalid: 'invalid',
    },
};

const registeredMethods = registerdMethods('/ip hotspot user profile', {
    writableFields: hotspotUserProfileFields.writable,
    readableFields: hotspotUserProfileFields.readable,
});

class HotspotUserProfile {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print({ where, detail } = {}) { return registeredMethods.print({ where, detail }); }
}

export default new HotspotUserProfile();
