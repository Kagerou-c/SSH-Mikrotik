import { buildQuery } from '../../../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../../../utils/check-valid-data.js';
const fields = {
    key: 'key',
    fileName: 'file-name'
};
const methods = {
    exportPublicKey(data = {}) {
        const result = checkValidData(data, fields);
        return {
            command: buildQuery('/ip ipsec key rsa export-pub-key', result.validData),
            error: result.fieldsError
        };
    }
};
class RsaExportPublicKey {
    export(data = {}) { return methods.exportPublicKey(data); }
}
export default new RsaExportPublicKey();
