import { registerdMethods } from '../../../utils/methods.js';

const natPmpFields = {
    writable: {
        enabled: 'enabled',
    },
    readable: {},
};

const registeredMethods = registerdMethods('/ip nat-pmp', {
    writableFields: natPmpFields.writable,
    readableFields: natPmpFields.readable,
});

class NatPmp {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// NAT-PMP settings follow the RouterOS 7.26 /ip/nat-pmp CLI reference.
export default new NatPmp();
