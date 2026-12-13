import { registerdMethods } from '../../../../utils/methods.js';
const fields = {
    writable: {},
    readable: {
        spi: 'spi',
        state: 'state',
        authAlgorithm: 'auth-algorithm',
        encAlgorithm: 'enc-algorithm',
        encKeySize: 'enc-key-size',
        authKey: 'auth-key',
        encKey: 'enc-key',
        addtime: 'addtime',
        expiresIn: 'expires-in',
        addLifetime: 'add-lifetime',
        currentBytes: 'current-bytes',
        currentPackets: 'current-packets',
        invalidPackets: 'invalid-packets',
        replay: 'replay',
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        seenTraffic: 'seen-traffic',
        hwAead: 'hw-aead',
        ah: 'ah',
        esp: 'esp'
    }
};
const methods = registerdMethods('/ip ipsec installed-sa', { readableFields: fields.readable });
class IpsecInstalledSa {
    print(d = {}) { return methods.print(d) } flush() { return { command: '/ip ipsec installed-sa flush', error: '' }; }
}
export default new IpsecInstalledSa();
