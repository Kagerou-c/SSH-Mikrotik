import { registerdMethods } from '../../../utils/methods.js';

const eoipTunnelFields = {
    // Writable properties — used by add and set.
    writable: {
        name: 'name',
        remoteAddress: 'remote-address',
        tunnelId: 'tunnel-id',
        localAddress: 'local-address',
        macAddress: 'mac-address',
        mtu: 'mtu',
        arp: 'arp',
        arpTimeout: 'arp-timeout',
        loopProtect: 'loop-protect',
        loopProtectSendInterval: 'loop-protect-send-interval',
        loopProtectDisableTime: 'loop-protect-disable-time',
        keepalive: 'keepalive',
        clampTcpMss: 'clamp-tcp-mss',
        dscp: 'dscp',
        dontFragment: 'dont-fragment',
        allowFastPath: 'allow-fast-path',
        ipsecSecret: 'ipsec-secret',
        disabled: 'disabled',
        comment: 'comment',
    },
    // Read-only properties — accepted as selectors and print filters.
    readable: {
        running: 'running',
        actualMtu: 'actual-mtu',
        l2mtu: 'l2mtu',
        loopProtectStatus: 'loop-protect-status',
        dynamic: 'dynamic',
        invalid: 'invalid',
    },
};

const registeredMethods = registerdMethods('/interface eoip', {
    writableFields: eoipTunnelFields.writable,
    readableFields: eoipTunnelFields.readable,
});

class EoIPTunnel {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new EoIPTunnel();

export { EoIPTunnel as EoIPTunel };

export const testEoIPTunnel = (data) => {
    const method = registeredMethods[data.type];
    if (!method) throw new Error(`Metode EoIP tunnel '${data.type}' tidak didukung`);
    return method(data);
};
