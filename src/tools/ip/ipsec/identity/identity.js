import { registerdMethods } from '../../../../utils/methods.js';
const fields = {
    writable: {
        peer: 'peer',
        authMethod: 'auth-method',
        eapMethods: 'eap-methods',
        modeConfig: 'mode-config',
        notrackChain: 'notrack-chain',
        myId: 'my-id',
        remoteId: 'remote-id',
        matchBy: 'match-by',
        key: 'key',
        remoteKey: 'remote-key',
        secret: 'secret',
        certificate: 'certificate',
        remoteCertificate: 'remote-certificate',
        username: 'username',
        password: 'password',
        generatePolicy: 'generate-policy',
        policyTemplateGroup: 'policy-template-group',
        disabled: 'disabled'
    },
    readable: { dynamic: 'dynamic' },
};
const methods = registerdMethods('/ip ipsec identity', { writableFields: fields.writable, readableFields: fields.readable });
class IpsecIdentity { add(d) { return methods.add(d) } set(d) { return methods.set(d) } remove(d) { return methods.remove(d) } enable(d) { return methods.enable(d) } disable(d) { return methods.disable(d) } print(d = {}) { return methods.print(d) } }
// Authentication, certificate, key, EAP and generated-policy fields follow RouterOS 7.26 CLI reference.
export default new IpsecIdentity();
