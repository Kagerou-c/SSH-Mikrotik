import { buildQuery } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const fields = { 
    bridge: 'bridge', 
    cascadePorts: 'cascade-ports', 
    switch: 'switch' 
};

const registeredMethods = {
    set: (data) => {
        const result = checkValidData(data, fields);
        return { command: buildQuery('/interface bridge port-controller set', result.validData), error: result.fieldsError };
    },
    print: ({ detail } = {}) => (
        { command: buildQuery('/interface bridge port-controller print', {}, false, { detail }), error: '' }),
};

class PortController {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
}
// Legacy RouterOS (feature removed in v7.18). Properties: bridge, cascade-ports, switch.
export default new PortController();
