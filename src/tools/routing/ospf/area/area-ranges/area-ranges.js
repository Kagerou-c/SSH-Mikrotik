import { registerdMethods } from '../../../../../utils/methods.js';

const ospfAreaRangeFields = {
    writable: {
        area: 'area',
        prefix: 'prefix',
        advertise: 'advertise',
        cost: 'cost',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        inactive: 'inactive',
    },
};

const registeredMethods = registerdMethods('/routing/ospf/area/range', {
    writableFields: ospfAreaRangeFields.writable,
    readableFields: ospfAreaRangeFields.readable,
});

class OSPFAreaRanges {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Properties follow the RouterOS 7 /routing/ospf/area/range CLI reference.
export default new OSPFAreaRanges();
