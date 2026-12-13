import { registerdMethods } from '../../../../utils/methods.js';

const pimsmStaticRpFields = {
    writable: {
        instance: 'instance',
        group: 'group',
        address: 'address',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        inactive: 'inactive',
    },
};

const methods = registerdMethods('/routing/pimsm/static-rp', {
    writableFields: pimsmStaticRpFields.writable,
    readableFields: pimsmStaticRpFields.readable,
});

class PIMSStaticRP {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 static-rp properties: instance, group, address, comment, disabled, inactive.
export default new PIMSStaticRP();
