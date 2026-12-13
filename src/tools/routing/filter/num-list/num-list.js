import { registerdMethods } from '../../../../utils/methods.js';

const numListFields = {
    writable: {
        list: 'list',
        range: 'range',
        comment: 'comment',
        disabled: 'disabled'
    },
    readable: {},
};

const methods = registerdMethods('/routing/filter/num-list', {
    writableFields: numListFields.writable,
    readableFields: numListFields.readable,
});

class RoutingFilterNumList {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// Entry and common list properties follow the RouterOS 7 CLI reference.
export default new RoutingFilterNumList();
