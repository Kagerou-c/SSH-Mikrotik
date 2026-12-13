import { buildQuery, buildQueryFind } from '../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../utils/check-valid-data.js';

const readable = { name: 'name' };
const writable = { duration: 'duration', till: 'till' };
const registeredMethods = {
    pause: ({ where = {}, ...data } = {}) => {
        const selector = checkValidData(where, readable);
        const values = checkValidData(data, writable);
        const command = Object.keys(selector.validData).length
            ? buildQueryFind('/ip kid-control pause', selector.validData, values.validData)
            : buildQuery('/ip kid-control pause', values.validData);
        return { command, error: [selector.fieldsError, values.fieldsError].filter(Boolean) };
    },
};
class KidControlPause { pause(data = {}) { return registeredMethods.pause(data); } }
export default new KidControlPause();
