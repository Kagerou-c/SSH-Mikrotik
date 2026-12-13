import { registerdMethods } from '../../../../utils/methods.js';

const fields = { writable: { path: 'path', allowUploads: 'allow-uploads', expires: 'expires' }, readable: { key: 'key', url: 'url', directUrl: 'direct-url', downloads: 'downloads', disabled: 'disabled', invalid: 'invalid', dynamic: 'dynamic' } };
const methods = registerdMethods('/ip cloud back-to-home-file', { writableFields: fields.writable, readableFields: fields.readable });
class BackToHomeFile {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}
export default new BackToHomeFile();
