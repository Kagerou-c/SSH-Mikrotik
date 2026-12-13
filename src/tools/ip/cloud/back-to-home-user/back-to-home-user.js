import { registerdMethods } from '../../../../utils/methods.js';

const fields = {
    writable: { name: 'name', expires: 'expires', clientDns: 'client-dns', clientAllowedAddress: 'client-allowed-address', allowLan: 'allow-lan', privateKey: 'private-key', publicKey: 'public-key', fileAccess: 'file-access', fileAccessPath: 'file-access-path', comment: 'comment' },
    readable: { clientAddress: 'client-address', fileAccessToken: 'file-access-token', disabled: 'disabled', active: 'active' },
};
const methods = registerdMethods('/ip cloud back-to-home-user', { writableFields: fields.writable, readableFields: fields.readable });
class BackToHomeUser {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}
export default new BackToHomeUser();
