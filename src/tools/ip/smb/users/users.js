import { registerdMethods } from '../../../../utils/methods.js';

const smbUsersFields = {
    writable: {
        name: 'name',
        password: 'password',
        readOnly: 'read-only',
        disabled: 'disabled',
        comment: 'comment',
    },
    readable: {
        default: 'default',
    },
};

const registeredMethods = registerdMethods('/ip smb users', {
    writableFields: smbUsersFields.writable,
    readableFields: smbUsersFields.readable,
});

class SmbUsers {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new SmbUsers();
