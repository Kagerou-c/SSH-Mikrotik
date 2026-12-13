import { registerdMethods } from "../../../utils/methods";
import sshRegenerateHostKey from "./regenerate-host-key/regenerae-host-key";
import sshImportHostKey from "./import-host-key/import-host-key";
import sshExportHostKey from "./export-host-key/export-host-key";

const sshFields ={
    writeable:{
        ciphers:'ciphers',
        forwardingEnabled:'forwarding-enabled',
        passwordAuthentication:'password-authentication',
        publickeyAuthenticationOptions:'publickey-authentication-options',
        strongCrypto:'strong-crypto',
        knownHostsValidation:'known-hosts-validation',
        knownHostsTrustedSubnets:'known-hosts-trusted-subnets',
        hostKeySize:'host-key-size',
        hostKeyType:'host-key-type', 
        
    },
    readable:{
        hostKeyFingerprint:'host-key-fingerprint'
    }
}

const methods = registerdMethods('/ip ssh', {
    writableFields:sshFields.writeable,
    readableFields:sshFields.readable,
})

//export dan get akan hadir di method

class SSH{
    set(data){return methods.set(data)}
    print(data){return methods.print(data)}
    importHostKey(data){return sshImportHostKey.run(data)}
    exportHostKey(data){return sshExportHostKey.run(data)}
    regenerateHostKey(data){return sshRegenerateHostKey.run(data)}
}

export default new SSH()