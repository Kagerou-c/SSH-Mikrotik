import { registerdMethods } from '../../../utils/methods.js';

const fields = {
    writable: {
        name: 'name', sun: 'sun', mon: 'mon', tue: 'tue', wed: 'wed', thu: 'thu', fri: 'fri', sat: 'sat',
        rateLimit: 'rate-limit', turSun: 'tur-sun', turMon: 'tur-mon', turTue: 'tur-tue', turWed: 'tur-wed',
        turThu: 'tur-thu', turFri: 'tur-fri', turSat: 'tur-sat',
    },
    readable: { pauseLeft: 'pause-left', pauseTill: 'pause-till', disabled: 'disabled', paused: 'paused', blocked: 'blocked', rateLimited: 'rate-limited' },
};
const methods = registerdMethods('/ip kid-control', { writableFields: fields.writable, readableFields: fields.readable });
class KidControl {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}
// Profile schedule, rate-limit and status fields follow RouterOS 7.26 CLI reference.
export default new KidControl();
