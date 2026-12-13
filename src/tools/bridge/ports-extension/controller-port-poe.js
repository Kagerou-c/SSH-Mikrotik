import { buildQuery, buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const fields = { readable: { name: 'name', device: 'device', poeOutStatus: 'poe-out-status', poeOutVoltage: 'poe-out-voltage', poeOutCurrent: 'poe-out-current', poeOutPower: 'poe-out-power' } };
const registeredMethods = {
    print: ({ where = {}, detail } = {}) => {
        const result = checkValidData(where, fields.readable);
        return { command: buildQuery('/interface bridge port-controller port poe print', result.validData, true, { detail }), error: result.fieldsError };
    },
    monitor: ({ where = {}, once = true } = {}) => {
        const result = checkValidData(where, fields.readable);
        const command = buildQueryFind('/interface bridge port-controller port poe monitor', result.validData);
        return { command: `${command}${once ? ' once' : ''}`, error: result.fieldsError };
    },
};
class ControllerPortPoe {
    print(data = {}) { return registeredMethods.print(data); }
    monitor(data = {}) { return registeredMethods.monitor(data); }
}
// Legacy RouterOS (feature removed in v7.18). Documented monitor fields: poe-out-status, poe-out-voltage, poe-out-current, poe-out-power.
export default new ControllerPortPoe();
