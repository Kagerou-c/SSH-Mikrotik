import { registerdMethods } from "../../../utils/methods.js";

const interfaceListFields = {
    writable: {
        name: 'name',
        include: 'include',
        exclude: 'exclude',
        comment: 'comment',
    },
    readable: {
        dynamic: 'dynamic',
    },
};

const registeredMethods = registerdMethods('/interface list', {
    writableFields: interfaceListFields.writable,
    readableFields: interfaceListFields.readable,
});

class InterfaceList {
    add(data) {
        return registeredMethods.add(data);
    }
    set(data) {
        return registeredMethods.set(data);
    }
    remove(data) {
        return registeredMethods.remove(data);
    }
    print(data = {}) {
        return registeredMethods.print(data);
    }
}

export default new InterfaceList();
