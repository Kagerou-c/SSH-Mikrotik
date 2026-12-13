import { registerdMethods } from '../../../../utils/methods.js';

const selectRuleFields = {
    writable: {
        chain: 'chain',
        doWhere: 'do-where',
        doGroupNum: 'do-group-num',
        doGroupPrfx: 'do-group-prfx',
        doSelectNum: 'do-select-num',
        doSelectPrfx: 'do-select-prfx',
        doTake: 'do-take',
        doJump: 'do-jump',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: { invalid: 'invalid' },
};

const methods = registerdMethods('/routing/filter/select-rule', {
    writableFields: selectRuleFields.writable,
    readableFields: selectRuleFields.readable,
});

class RoutingFilterSelectRules {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// All selection operations and flags follow the RouterOS 7 CLI reference.
export default new RoutingFilterSelectRules();
