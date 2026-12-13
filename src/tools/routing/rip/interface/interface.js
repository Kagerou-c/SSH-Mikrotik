import { registerdMethods } from '../../../../utils/methods.js';

const ripInterfaceFields = {
    writable: {},
    readable: {
        instance: 'instance',
        interface: 'interface',
        address: 'address',
        bfd: 'bfd',
    },
};

const methods = registerdMethods('/routing/rip/interface', {
    writableFields: ripInterfaceFields.writable,
    readableFields: ripInterfaceFields.readable,
});

class RIPInterface {
    print(data = {}) { return methods.print(data); }
}

// Read-only RouterOS 7 properties follow /routing/rip/interface.
export default new RIPInterface();
