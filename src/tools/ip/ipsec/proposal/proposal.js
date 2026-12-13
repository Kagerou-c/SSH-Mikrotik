import { registerdMethods } from '../../../../utils/methods.js';
const fields = {
    writable: {
        name: 'name',
        authAlgorithms: 'auth-algorithms',
        encAlgorithms: 'enc-algorithms',
        lifetime: 'lifetime',
        pfsGroup: 'pfs-group',
        disabled: 'disabled'
    },
    readable: {
        default: 'default'
    }
};
const methods = registerdMethods('/ip ipsec proposal', { writableFields: fields.writable, readableFields: fields.readable });
class IpsecProposal {
    add(d) { return methods.add(d) }
    set(d) { return methods.set(d) }
    remove(d) { return methods.remove(d) }
    enable(d) { return methods.enable(d) }
    disable(d) { return methods.disable(d) }
    print(d = {}) { return methods.print(d) }
}
// Phase 2 proposal properties follow RouterOS 7.26 CLI reference.
export default new IpsecProposal();
