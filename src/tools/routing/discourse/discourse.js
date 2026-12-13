import { buildQuery } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const discourseFields = {
    writable: {
        dsts: 'dsts',
        select: 'select',
        chain: 'chain',
        raw: 'raw',
    },
    readable: {
        text: 'text',
    },
};

class RoutingDiscourse {
    run(data = {}) {
        const result = checkValidData(data, discourseFields.writable);
        return {
            command: buildQuery('/routing/discourse', result.validData),
            error: result.fieldsError,
        };
    }
}

// RouterOS 7 command arguments: dsts, select, chain, raw; read-only result: text.
export default new RoutingDiscourse();
