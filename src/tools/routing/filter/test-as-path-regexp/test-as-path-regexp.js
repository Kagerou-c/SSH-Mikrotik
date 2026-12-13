import { buildQuery } from '../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../utils/check-valid-data.js';

const testAsPathRegexpFields = {
    writable: {
        regexp: 'regexp',
        asPath: 'as-path'
    },
    readable: {
        result: 'result'
    },
};

class RoutingFilterTestAsPathRegexp {
    run(data = {}) {
        const result = checkValidData(data, testAsPathRegexpFields.writable);
        return {
            command: buildQuery('/routing/filter/test-as-path-regexp', result.validData),
            error: result.fieldsError,
        };
    }
}

// regexp and as-path are command inputs; result is read-only output.
export default new RoutingFilterTestAsPathRegexp();
