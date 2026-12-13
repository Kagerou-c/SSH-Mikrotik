import { buildQuery, buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const fields = {
    readable: { name: 'name', device: 'device', pcid: 'pcid', portStatus: 'port-status', rate: 'rate', status: 'status' },
    monitor: { name: 'name', status: 'status', rate: 'rate', portStatus: 'port-status', pcid: 'pcid' },
};
const registeredMethods = {
    print: ({ where = {}, detail } = {}) => {
        const result = checkValidData(where, fields.readable);
        return { command: buildQuery('/interface bridge port-controller port print', result.validData, true, { detail }), error: result.fieldsError };
    },
    monitor: ({ where = {}, once = true } = {}) => {
        const result = checkValidData(where, fields.readable);
        const command = buildQueryFind('/interface bridge port-controller port monitor', result.validData);
        return { command: `${command}${once ? ' once' : ''}`, error: result.fieldsError };
    },
};
class ControllerPort {
    print(data = {}) { return registeredMethods.print(data); }
    monitor(data = {}) { return registeredMethods.monitor(data); }
}
// Legacy RouterOS (feature removed in v7.18). Dynamic PE port fields: device, name, pcid, port-status, rate, status.
export default new ControllerPort();
