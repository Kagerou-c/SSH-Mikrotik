import { registerdMethods } from '../../../utils/methods.js';

const routingFantasyFields = {
    writable: {
        name: 'name',
        dstAddress: 'dst-address',
        prefixLength: 'prefix-length',
        gateway: 'gateway',
        scope: 'scope',
        targetScope: 'target-scope',
        instanceId: 'instance-id',
        dealerId: 'dealer-id',
        seed: 'seed',
        count: 'count',
        offset: 'offset',
        privOffs: 'priv-offs',
        privSize: 'priv-size',
        useHold: 'use-hold',
        disabled: 'disabled',
    },
    readable: {
        invalid: 'invalid',
    },
};

const methods = registerdMethods('/routing/fantasy', {
    writableFields: routingFantasyFields.writable,
    readableFields: routingFantasyFields.readable,
});

class RoutingFantasy {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 fantasy properties: name, dst-address, prefix-length, gateway,
// scope, target-scope, instance-id, dealer-id, seed, count, offset, priv-offs,
// priv-size, use-hold, disabled; read-only flag: invalid.
export default new RoutingFantasy();
