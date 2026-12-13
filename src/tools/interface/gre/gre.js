import { registerdMethods } from '../../../utils/methods.js';

const greTunnelFields = {
    // Writable GRE properties documented by MikroTik.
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
    // Read-only property documented by MikroTik.
    readable: {
        actualMtu: 'actual-mtu',
        l2mtu: 'l2mtu',
    },
};

const registeredMethods = registerdMethods('/interface gre', {
    writableFields: greTunnelFields.writable,
    readableFields: greTunnelFields.readable,
});

class GRETunnel {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new GRETunnel();

// Preserve the spelling used by the existing GRE-tunel directory/file.
export { GRETunnel as GRETunel };

export const testGRETunnel = (data) => {
    const method = registeredMethods[data.type];
    if (!method) throw new Error(`Metode GRE tunnel '${data.type}' tidak didukung`);
    return method(data);
};
