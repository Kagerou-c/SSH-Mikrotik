import { buildQuery } from '../../../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../../../utils/check-valid-data.js';
const fields = {
    fileName: 'file-name',
    name: 'name',
    passphrase: 'passphrase'
};
const methods = { importKey(data = {}) { const result = checkValidData(data, fields); return { command: buildQuery('/ip ipsec key rsa import', result.validData), error: result.fieldsError }; } };
class RsaImport {
    importKey(data = {}) { return methods.importKey(data); }
}
export default new RsaImport();
