import { registerdMethods } from '../../../../utils/methods.js';
const fields = {
    writable: {
        peer: 'peer',
        tunnel: 'tunnel',
        group: 'group',
        srcAddress: 'src-address',
        srcPort: 'src-port',
        dstAddress: 'dst-address',
        dstPort: 'dst-port',
        protocol: 'protocol',
        action: 'action',
        level: 'level',
        ipsecProtocols: 'ipsec-protocols',
        saSrcAddress: 'sa-src-address',
        saDstAddress: 'sa-dst-address',
        proposal: 'proposal',
        template: 'template',
        disabled: 'disabled'
    },
    readable: {
        backup: 'backup',
        dynamic: 'dynamic',
        invalid: 'invalid',
        active: 'active',
        default: 'default',
        activeInterface: 'active-interface',
        ph2Count: 'ph2-count',
        ph2State: 'ph2-state'
    },
};
const methods = registerdMethods('/ip ipsec policy', { writableFields: fields.writable, readableFields: fields.readable });
class IpsecPolicy {
    add(d) { return methods.add(d) }
    set(d) { return methods.set(d) }
    remove(d) { return methods.remove(d) }
    enable(d) { return methods.enable(d) }
    disable(d) { return methods.disable(d) }
    print(d = {}) { return methods.print(d) }
}
export default new IpsecPolicy();
