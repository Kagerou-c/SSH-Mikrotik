import { registerdMethods } from '../../../../utils/methods.js';

const communityExtListFields = {
    writable: {
        list: 'list',
        communities: 'communities',
        regexp: 'regexp',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {},
};

const methods = registerdMethods('/routing/filter/community-ext-list', {
    writableFields: communityExtListFields.writable,
    readableFields: communityExtListFields.readable,
});

class RoutingFilterCommunityExtList {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// Entry and common list properties follow the RouterOS 7 CLI reference.
export default new RoutingFilterCommunityExtList();
