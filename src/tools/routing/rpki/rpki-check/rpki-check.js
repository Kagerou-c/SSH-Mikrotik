import { buildQuery } from '../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../utils/check-valid-data.js';

const rpkiCheckFields = {
    writable: {
        prefix: 'prefix',
        group: 'group',
        originAs: 'origin-as',
    },
    readable: { result: 'result' },
};

class RPKICheck {
    run(data = {}) {
        const result = checkValidData(data, rpkiCheckFields.writable);
        return {
            command: buildQuery('/routing/rpki/rpki-check', result.validData),
            error: result.fieldsError,
        };
    }
}

// Command inputs and output follow the RouterOS 7 CLI reference.
export default new RPKICheck();
