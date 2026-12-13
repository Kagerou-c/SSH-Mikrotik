import { buildQuery } from "../../../../utils/buildQuery";
import { checkValidData } from "../../../../utils/check-valid-data";

const SSHExportHostKeyFields = {
    writable: {
        keyFilePrefix: 'key-file-prefix',
        passpharse: 'passpharse'
    },
    readable: {}
}

const method = {
    run: (data) => {
        const fieldsData = checkValidData(data, SSHExportHostKeyFields.writable)
        return {
            command: buildQuery('/ip ssh export-host-key', fieldsData.validData),
            error: fieldsData.fieldsError
        }
    }
}

class SSHExportHostKey {
    run(data) {
        return method.run(data)
    }
}

export default new SSHExportHostKey()