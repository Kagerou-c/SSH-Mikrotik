import { buildQuery } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const fields = { controlPorts: 'control-ports', excludedPorts: 'excluded-ports', switch: 'switch' };
const registeredMethods = {
    set: (data) => {
        const result = checkValidData(data, fields);
        return { command: buildQuery('/interface bridge port-extender set', result.validData), error: result.fieldsError };
    },
    print: ({ detail } = {}) => ({ command: buildQuery('/interface bridge port-extender print', {}, false, { detail }), error: '' }),
};
class PortExtender {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
}
// Legacy RouterOS (feature removed in v7.18). Properties: control-ports, excluded-ports, switch.
export default new PortExtender();
