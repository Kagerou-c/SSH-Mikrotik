import { registerdMethods } from '../../../../utils/methods.js';

const rpkiSessionFields = {
    writable: {},
    readable: {
        group: 'group',
        address: 'address',
        port: 'port',
        state: 'state',
        version: 'version',
        session: 'session',
        serial: 'serial',
        expires: 'expires',
    },
};

const methods = registerdMethods('/routing/rpki/session', {
    writableFields: rpkiSessionFields.writable,
    readableFields: rpkiSessionFields.readable,
});

class RPKISessions {
    print(data = {}) { return methods.print(data); }
}

// All read-only session arguments follow the RouterOS 7 CLI reference.
export default new RPKISessions();
