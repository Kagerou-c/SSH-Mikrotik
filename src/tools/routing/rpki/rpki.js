import { registerdMethods } from '../../../utils/methods.js';

const rpkiFields = {
    writable: {
        group: 'group',
        address: 'address',
        port: 'port',
        vrf: 'vrf',
        preference: 'preference',
        refreshInterval: 'refresh-interval',
        retryInterval: 'retry-interval',
        expireInterval: 'expire-interval',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {},
};

const methods = registerdMethods('/routing/rpki', {
    writableFields: rpkiFields.writable,
    readableFields: rpkiFields.readable,
});

class RPKI {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// All RPKI entry arguments and shared list properties follow the RouterOS 7 CLI reference.
export default new RPKI();
