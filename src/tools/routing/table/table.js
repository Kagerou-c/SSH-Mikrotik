import { registerdMethods } from '../../../../utils/methods.js';

const routingTableFields = {
    writable: {
        name: 'name',
        fib: 'fib',
    },
    readable: {
        dynamic: 'dynamic',
        disabled: 'disabled',
        invalid: 'invalid',
        used: 'used',
    },
};

const methods = registerdMethods('/routing/table', {
    writableFields: routingTableFields.writable,
    readableFields: routingTableFields.readable,
});

class RoutingTable {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 table flags: dynamic, disabled, invalid, used. Properties: name, fib.
export default new RoutingTable();
