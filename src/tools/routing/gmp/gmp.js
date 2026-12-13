import { registerdMethods } from '../../../utils/methods.js';

const gmpFields = {
    writable: {
        interfaces: 'interfaces',
        groups: 'groups',
        exclude: 'exclude',
        sources: 'sources',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {},
};

const registeredMethods = registerdMethods('/routing/gmp', {
    writableFields: gmpFields.writable,
    readableFields: gmpFields.readable,
});

class GroupManagementProtocol {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Properties follow the RouterOS 7 /routing/gmp CLI reference.
export default new GroupManagementProtocol();
