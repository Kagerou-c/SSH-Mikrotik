import { buildQuery } from '../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../utils/check-valid-data.js';

const rpkiQueryFields = {
    writable: {
        group: 'group',
        prefix: 'prefix',
        exact: 'exact',
    },
    readable: { results: 'results' },
};

class RPKIQuery {
    run(data = {}) {
        const result = checkValidData(data, rpkiQueryFields.writable);
        return {
            command: buildQuery('/routing/rpki/rpki-query', result.validData),
            error: result.fieldsError,
        };
    }
}

// Command inputs and output follow the RouterOS 7 CLI reference.
export default new RPKIQuery();
