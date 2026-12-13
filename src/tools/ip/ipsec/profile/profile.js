import { registerdMethods } from '../../../../utils/methods.js';
const fields = {
    writable: { name: 'name', hashAlgorithm: 'hash-algorithm', prfAlgorithm: 'prf-algorithm', encAlgorithm: 'enc-algorithm', dhGroup: 'dh-group', lifetime: 'lifetime', lifeBytes: 'lifebytes', proposalCheck: 'proposal-check', natTraversal: 'nat-traversal', ppk: 'ppk', dpdInterval: 'dpd-interval', dpdMaximumFailures: 'dpd-maximum-failures' },
    readable: { default: 'default' },
};
const methods = registerdMethods('/ip ipsec profile', { writableFields: fields.writable, readableFields: fields.readable });
class IpsecProfile { add(d) { return methods.add(d) } set(d) { return methods.set(d) } remove(d) { return methods.remove(d) } enable(d) { return methods.enable(d) } disable(d) { return methods.disable(d) } print(d = {}) { return methods.print(d) } }
// IKE Phase 1 properties follow RouterOS 7.26 CLI reference.
export default new IpsecProfile();
