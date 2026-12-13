import { buildQuery } from '../../../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../../../utils/check-valid-data.js';
const fields = {
    peer: 'peer',
    size: 'size',
    count: 'count'
};
const methods = { generate(data = {}) { const result = checkValidData(data, fields); return { command: buildQuery('/ip ipsec key psk generate', result.validData), error: result.fieldsError }; } };

class PskGenerate {
    generate(data = {}) { return methods.generate(data); }
}
export default new PskGenerate();
