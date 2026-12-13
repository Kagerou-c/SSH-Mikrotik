import { registerdMethods } from '../../../../utils/methods.js';

const ospfAreaFields = {
    writable: {
        name: 'name',
        instance: 'instance',
        areaId: 'area-id',
        type: 'type',
        noSummaries: 'no-summaries',
        defaultCost: 'default-cost',
        nssaTranslator: 'nssa-translator',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        inactive: 'inactive',
        dynamic: 'dynamic',
        transitCapable: 'transit-capable',
    },
};

const registeredMethods = registerdMethods('/routing/ospf/area', {
    writableFields: ospfAreaFields.writable,
    readableFields: ospfAreaFields.readable,
});

class OSPFArea {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Properties follow the RouterOS 7 /routing/ospf/area CLI reference.
export default new OSPFArea();
