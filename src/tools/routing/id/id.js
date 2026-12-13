import { registerdMethods } from '../../../utils/methods.js';

const routingIdFields = {
    writable: {
        name: 'name',
        id: 'id',
        selectDynamicId: 'select-dynamic-id',
        selectFromVrf: 'select-from-vrf',
        disabled: 'disabled',
    },
    readable: {
        dynamic: 'dynamic',
        inactive: 'inactive',
        dynamicId: 'dynamic-id',
    },
};

const methods = registerdMethods('/routing/id', {
    writableFields: routingIdFields.writable,
    readableFields: routingIdFields.readable,
});

class RoutingId {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 flags: disabled, dynamic, inactive. Writable properties: name, id,
// select-dynamic-id, select-from-vrf, disabled. Read-only property: dynamic-id.
export default new RoutingId();
