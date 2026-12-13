import { registerdMethods } from '../../../../utils/methods.js';
const fields = {
    writable: {
        xauthUseRadius: 'xauth-use-radius',
        accounting: 'accounting',
        interimUpdate: 'interim-update',
        ddosCookieThreshold: 'ddos-cookie-threshold'
    },
    readable: {}
};
const methods = registerdMethods('/ip ipsec settings', { writableFields: fields.writable, readableFields: fields.readable });
class IpsecSettings {
    set(d) { return methods.set(d) }
    print(d = {}) { return methods.print(d) }
}
export default new IpsecSettings();
