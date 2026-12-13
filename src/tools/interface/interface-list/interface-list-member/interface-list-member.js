import { registerdMethods } from '../../../../utils/methods.js';

const interfaceListMemberFields = {
    writable: {
        comment: 'comment',
        interface: 'interface',
        list: 'list',
    },
    readable: {
        dynamic: 'dynamic',
    },
};

const registeredMethods = registerdMethods('/interface list member', {
    writableFields: interfaceListMemberFields.writable,
    readableFields: interfaceListMemberFields.readable,
});

class InterfaceListMember {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new InterfaceListMember();
