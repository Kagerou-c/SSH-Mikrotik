import { buildQuery } from '../../../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../../../utils/check-valid-data.js';
const fields = {
    name: 'name',
    keySize: 'key-size'
};
const methods = { generate(data = {}) { const result = checkValidData(data, fields); return { command: buildQuery('/ip ipsec key rsa generate-key', result.validData), error: result.fieldsError }; } };
class RsaGenerateKey {
    generate(data = {}) { return methods.generate(data); }
}
export default new RsaGenerateKey();
