import { registerdMethods } from '../../../../utils/methods.js';

const connectionFields = {
    readable: {
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        state: 'state',
        txBytes: 'tx-bytes',
        rxBytes: 'rx-bytes',
        protocol: 'protocol',
        client: 'client',
        server: 'server',
    },
};

const registeredMethods = registerdMethods('/ip proxy connections', {
    readableFields: connectionFields.readable,
});

class ProxyConnections {
    print(data = {}) { return registeredMethods.print(data); }
}

export default new ProxyConnections();
