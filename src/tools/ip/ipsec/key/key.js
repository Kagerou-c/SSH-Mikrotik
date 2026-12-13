import { registerdMethods } from '../../../../utils/methods.js';
const fields = {
    writable: {},
    readable: {}
};
const methods = registerdMethods('/ip ipsec key', { readableFields: fields.readable });
class IpsecKey {
    print(d = {}) { return methods.print(d) }
}
export default new IpsecKey();
