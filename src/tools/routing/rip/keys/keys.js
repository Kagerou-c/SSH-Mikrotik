import { registerdMethods } from '../../../../utils/methods.js';

const ripKeyFields = {
    writable: {
        chain: 'chain',
        keyId: 'key-id',
        key: 'key',
        validFrom: 'valid-from',
        validTill: 'valid-till',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {},
};

const methods = registerdMethods('/routing/rip/keys', {
    writableFields: ripKeyFields.writable,
    readableFields: ripKeyFields.readable,
});

class RIPKeys {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 keys properties: chain, key-id, key, valid-from, valid-till,
// comment, disabled.
export default new RIPKeys();
