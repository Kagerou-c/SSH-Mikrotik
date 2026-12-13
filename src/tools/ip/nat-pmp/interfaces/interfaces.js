import { registerdMethods } from '../../../../utils/methods.js';

const natPmpInterfaceFields = {
    writable: {
        interface: 'interface',
        type: 'type',
        forcedIp: 'forced-ip',
    },
    readable: {
        disabled: 'disabled',
        dynamic: 'dynamic',
    },
};

const registeredMethods = registerdMethods('/ip nat-pmp interfaces', {
    writableFields: natPmpInterfaceFields.writable,
    readableFields: natPmpInterfaceFields.readable,
});

class NatPmpInterfaces {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// NAT-PMP interface roles and flags follow the RouterOS 7.26 /ip/nat-pmp/interfaces CLI reference.
export default new NatPmpInterfaces();
