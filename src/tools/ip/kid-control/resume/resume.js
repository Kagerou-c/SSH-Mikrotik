import { buildQueryFind } from '../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../utils/check-valid-data.js';

const fields = { name: 'name' };
const registeredMethods = { resume: ({ where = {} } = {}) => { const result = checkValidData(where, fields); return { command: buildQueryFind('/ip kid-control resume', result.validData), error: result.fieldsError }; } };
class KidControlResume { resume(data = {}) { return registeredMethods.resume(data); } }
export default new KidControlResume();
