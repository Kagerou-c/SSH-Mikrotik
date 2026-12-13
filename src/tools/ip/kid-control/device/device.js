import { registerdMethods } from '../../../../utils/methods.js';

const fields = { writable: { name: 'name', macAddress: 'mac-address', user: 'user' }, readable: { all: 'all', static: 'static', dynamic: 'dynamic', disabled: 'disabled', blocked: 'blocked', limited: 'limited', inactive: 'inactive', ipAddress: 'ip-address', activity: 'activity', rateDown: 'rate-down', rateUp: 'rate-up', bytesDown: 'bytes-down', bytesUp: 'bytes-up', idleTime: 'idle-time' } };
const methods = registerdMethods('/ip kid-control device', { writableFields: fields.writable, readableFields: fields.readable });
class KidControlDevice {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}
export default new KidControlDevice();
