import { registerdMethods } from '../../../../utils/methods.js';

const chainFields = {
    writable: {},
    readable: { name: 'name', inactive: 'inactive', dynamic: 'dynamic' },
};

const methods = registerdMethods('/routing/filter/chain', {
    writableFields: chainFields.writable,
    readableFields: chainFields.readable,
});

class RoutingFilterChains {
    print(data = {}) { return methods.print(data); }
}

// Dynamic chain names and status flags follow the RouterOS 7 CLI reference.
export default new RoutingFilterChains();
