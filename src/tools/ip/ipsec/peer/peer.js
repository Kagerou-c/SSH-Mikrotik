import { registerdMethods } from '../../../../utils/methods.js';
const fields = {
    writable: {
        name: 'name',
        address: 'address',
        localAddress: 'local-address',
        passive: 'passive',
        port: 'port',
        profile: 'profile',
        exchangeMode: 'exchange-mode',
        sendInitialContact: 'send-initial-contact',
        ppkSecret: 'ppk-secret',
        disabled: 'disabled'
    },
    readable: {
        dynamic: 'dynamic',
        responder: 'responder',
        currentAddress: 'current-address'
    },
};
const methods = registerdMethods('/ip ipsec peer', { writableFields: fields.writable, readableFields: fields.readable });
class IpsecPeer {
    add(d) { return methods.add(d) }
    set(d) { return methods.set(d) }
    remove(d) { return methods.remove(d) }
    enable(d) { return methods.enable(d) }
    disable(d) { return methods.disable(d) }
    print(d = {}) { return methods.print(d) }
}
export default new IpsecPeer();
