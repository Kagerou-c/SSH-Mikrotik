import { registerdMethods } from '../../../../utils/methods.js';

const fields = { writable: { useLocalAddress: 'use-local-address' }, readable: {} };
const methods = registerdMethods('/ip cloud advanced', { writableFields: fields.writable, readableFields: fields.readable });
class CloudAdvanced { set(data) { return methods.set(data); } print(data = {}) { return methods.print(data); } }
export default new CloudAdvanced();
