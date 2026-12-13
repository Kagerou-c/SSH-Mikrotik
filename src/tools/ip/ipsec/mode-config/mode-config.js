import { registerdMethods } from '../../../../utils/methods.js';
const fields = {
    writable: {
        name: 'name',
        responder: 'responder',
        systemDns: 'system-dns',
        staticDns: 'static-dns',
        address: 'address',
        addressPool: 'address-pool',
        addressPrefixLength: 'address-prefix-length',
        address6: 'address6',
        address6Pool: 'address6-pool',
        splitInclude: 'split-include',
        splitDns: 'split-dns',
        srcAddressList: 'src-address-list',
        connectionMark: 'connection-mark',
        useResponderDns: 'use-responder-dns'
    },
    readable: {
        default: 'default'
    },
};
const methods = registerdMethods('/ip ipsec mode-config', { writableFields: fields.writable, readableFields: fields.readable });
class IpsecModeConfig {
    add(d) { return methods.add(d) }
    set(d) { return methods.set(d) }
    remove(d) { return methods.remove(d) }
    enable(d) { return methods.enable(d) }
    disable(d) { return methods.disable(d) }
    print(d = {}) { return methods.print(d) }
}
export default new IpsecModeConfig();
