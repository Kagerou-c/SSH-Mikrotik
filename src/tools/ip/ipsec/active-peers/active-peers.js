import { registerdMethods } from '../../../../utils/methods.js';
const fields = {
    writable: {}, readable: {
        id: 'id',
        localAddress: 'local-address',
        port: 'port',
        remoteAddress: 'remote-address',
        state: 'state',
        side: 'side',
        dynamicAddress: 'dynamic-address',
        uptime: 'uptime',
        lastSeen: 'last-seen',
        ph2Total: 'ph2-total',
        spii: 'spii',
        spir: 'spir',
        rxPackets: 'rx-packets',
        rxBytes: 'rx-bytes',
        txPackets: 'tx-packets',
        txBytes: 'tx-bytes',
        responder: 'responder',
        nattPeer: 'natt-peer',
        ppk: 'ppk'
    }
};
const methods = registerdMethods('/ip ipsec active-peers', { readableFields: fields.readable });
class IpsecActivePeers {
    print(d = {}) { return methods.print(d) }
}
export default new IpsecActivePeers();
