import { buildQueryFind } from '../../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../../utils/check-valid-data.js';

const fields = { name: 'name' };
const methods = {
    showClientConfig: ({ where = {} } = {}) => {
        const result = checkValidData(where, fields);
        return { command: buildQueryFind('/ip cloud back-to-home-user show-client-config', result.validData), error: result.fieldsError };
    },
};
class ShowClientConfig { show(data = {}) { return methods.showClientConfig(data); } }
export default new ShowClientConfig();
