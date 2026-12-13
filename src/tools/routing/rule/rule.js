import { registerdMethods } from '../../../utils/methods.js';

const routingRuleFields = {
    writable: {
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        routingMark: 'routing-mark',
        interface: 'interface',
        action: 'action',
        table: 'table',
        minPrefix: 'min-prefix',
        vrf: 'vrf',
        realm: 'realm',
        chain: 'chain',
    },
    readable: {
        disabled: 'disabled',
        inactive: 'inactive',
        default: 'default',
    },
};

const methods = registerdMethods('/routing/rule', {
    writableFields: routingRuleFields.writable,
    readableFields: routingRuleFields.readable,
});

class RoutingRule {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 rule flags: disabled, inactive, default. Properties: src-address,
// dst-address, routing-mark, interface, action, table, min-prefix, vrf, realm, chain.
export default new RoutingRule();
