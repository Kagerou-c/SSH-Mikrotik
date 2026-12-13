import { registerdMethods } from "../../../../utils/methods";

const BFDInterfaceFields = {
    // Writable properties documented for /routing/bfd/configuration.
    writable: {
        addressList: 'address-list',
        addresses: 'addresses',
        comment: 'comment',
        forbidBfd: 'forbid-bfd',
        interfaces: 'interfaces',
        minRx: 'min-rx',
        minTx: 'min-tx',
        multiplier: 'multiplier',
        vrf: 'vrf',
    },
    // Configuration entries do not document separate read-only properties.
    // These writable properties can also be used as find/where selectors.
    readable: {},
};

const registeredMethods = registerdMethods('/routing bfd configuration', {
    writableFields: BFDInterfaceFields.writable,
    readableFields: BFDInterfaceFields.readable,
});

class BFDInterfaces {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Configuration properties: address-list, addresses, comment, forbid-bfd,
// interfaces, min-rx, min-tx, multiplier, vrf.
export default new BFDInterfaces();
