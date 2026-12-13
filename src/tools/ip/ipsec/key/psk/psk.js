import { registerdMethods } from '../../../../../utils/methods.js';
const fields = {
    writable: {
        peer: 'peer',
        id: 'id',
        key: 'key'
    },
    readable: {}
};
const methods = registerdMethods('/ip ipsec key psk', { writableFields: fields.writable, readableFields: fields.readable });
class IpsecPsk {
    add(d) { return methods.add(d) }
    remove(d) { return methods.remove(d) }
    print(d = {}) { return methods.print(d) }
    generate(d = {}) { return { command: '/ip ipsec key psk generate', error: '' }; }
}
export default new IpsecPsk();
