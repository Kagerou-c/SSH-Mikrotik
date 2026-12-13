import { registerdMethods } from '../../../../utils/methods.js';

const routingFilterRuleFields = {
    writable: {
        chain: 'chain', rule: 'rule', comment: 'comment', disabled: 'disabled',
    },
    readable: { inactive: 'inactive' },
};

const methods = registerdMethods('/routing/filter/rule', {
    writableFields: routingFilterRuleFields.writable,
    readableFields: routingFilterRuleFields.readable,
});

class RoutingFilterRules {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// Only chain and rule are rule-specific properties; comment and disabled are shared list properties.
export default new RoutingFilterRules();
