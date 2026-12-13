import { buildQuery, buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const fields = {
    writable: {},
    readable: {
        name: 'name', peMac: 'pe-mac', descr: 'descr', controlPorts: 'control-ports',
        connectedViaPorts: 'connected-via-ports', connectedViaDevs: 'connected-via-devs', status: 'status',
    },
    monitor: {
        name: 'name', status: 'status', connectedViaPorts: 'connected-via-ports', connectedViaDevs: 'connected-via-devs',
    },
};
const registeredMethods = {
    print: ({ where = {}, detail } = {}) => {
        const result = checkValidData(where, fields.readable);
        return { command: buildQuery('/interface bridge port-controller device print', result.validData, true, { detail }), error: result.fieldsError };
    },
    monitor: ({ where = {}, once = true } = {}) => {
        const result = checkValidData(where, fields.readable);
        const command = buildQueryFind('/interface bridge port-controller device monitor', result.validData);
        return { command: `${command}${once ? ' once' : ''}`, error: result.fieldsError };
    },
    remove: (where) => {
        const result = checkValidData(where, fields.readable);
        return { command: buildQueryFind('/interface bridge port-controller device remove', result.validData), error: result.fieldsError };
    },
};
class PortControllerDevice {
    print(data = {}) { return registeredMethods.print(data); }
    monitor(data = {}) { return registeredMethods.monitor(data); }
    remove(data) { return registeredMethods.remove(data); }
}
// Legacy RouterOS (feature removed in v7.18). Printed fields: name, pe-mac, descr, control-ports; monitor adds status and connection path.
export default new PortControllerDevice();
