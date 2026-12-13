import { buildQuery } from "../../../../utils/buildQuery";
import { checkValidData } from "../../../../utils/check-valid-data";

const SSHImportHostKeyFields = {
    writable: {
        privateKeyFile: 'private-key-file',
        passpharse: 'passpharse'
    },
    readable: {}
}

const method = {
    run: (data) => {
        const fieldsData = checkValidData(data, SSHImportHostKeyFields.writable)
        return {
            command: buildQuery('/ip ssh import-host-key', fieldsData.validData),
            error: fieldsData.fieldsError
        }
    }
}

class SSHImportHostKey {
    run(data) {
        return method.run(data)
    }
}

export default new SSHImportHostKey()