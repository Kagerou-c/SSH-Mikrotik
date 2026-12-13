import { registerdMethods } from '../../../../../utils/methods.js';

const fields = {
    writable: { name: 'name' },
    readable: {
        keySize: 'key-size',
        privateKey: 'private-key',
        rsa: 'rsa'
    }
};

const methods = registerdMethods('/ip ipsec key rsa', { writableFields: fields.writable, readableFields: fields.readable });
class IpsecRsa {
    add(d) { return methods.add(d) }
    remove(d) { return methods.remove(d) }
    print(d = {}) { return methods.print(d) }
}
export default new IpsecRsa();
