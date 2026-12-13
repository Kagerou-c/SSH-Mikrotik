import { registerdMethods } from '../../../../../utils/methods.js';
const fields = {
    writable: {
        name: 'name'
    },
    readable: {
        interface: 'interface'
    }
};
const methods = registerdMethods('/ip ipsec policy group', { writableFields: fields.writable, readableFields: fields.readable });
class IpsecPolicyGroup {
    add(d) { return methods.add(d) }
    set(d) { return methods.set(d) }
    remove(d) { return methods.remove(d) }
    print(d = {}) { return methods.print(d) }
}
export default new IpsecPolicyGroup();
