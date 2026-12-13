import { registerdMethods } from '../../../../utils/methods.js';

const smbSharesFields = {
    writable: {
        name: 'name',
        directory: 'directory',
        disabled: 'disabled',
        comment: 'comment',
        validUsers: 'valid-users',
        invalidUsers: 'invalid-users',
        requireEncryption: 'require-encryption',
        maxSessions: 'max-sessions',
    },
    readable: {
        default: 'default',
        invalid: 'invalid',
    },
};

const registeredMethods = registerdMethods('/ip smb shares', {
    writableFields: smbSharesFields.writable,
    readableFields: smbSharesFields.readable,
});

class SmbShares {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new SmbShares();
