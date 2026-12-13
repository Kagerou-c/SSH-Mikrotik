import { registerdMethods } from '../../../utils/methods.js';

const ipipTunnelFields = {
    // Writable properties from the MikroTik IPIP documentation.
    writable: {
        allowFastPath: 'allow-fast-path',
        clampTcpMss: 'clamp-tcp-mss',
        comment: 'comment',
        disabled: 'disabled',
        dontFragment: 'dont-fragment',
        dscp: 'dscp',
        ipsecSecret: 'ipsec-secret',
        keepalive: 'keepalive',
        localAddress: 'local-address',
        mtu: 'mtu',
        name: 'name',
        remoteAddress: 'remote-address',
    },
    // Read-only value present in the supplied detailed print output.
    readable: {
        actualMtu: 'actual-mtu',
    },
};

const registeredMethods = registerdMethods('/interface ipip', {
    writableFields: ipipTunnelFields.writable,
    readableFields: ipipTunnelFields.readable,
});

class IPIPTunnel {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new IPIPTunnel();

// Backward compat
export const addIPIPTunnel = (data) => registeredMethods.add(data);
export const testIPIPTunnel = (data) => registeredMethods.add(data);
