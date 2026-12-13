import { registerdMethods } from '../../../../utils/methods.js';

const ospfLsaFields = {
    writable: {},
    readable: {
        instance: 'instance',
        area: 'area',
        link: 'link',
        linkInstanceId: 'link-instance-id',
        type: 'type',
        originator: 'originator',
        id: 'id',
        sequence: 'sequence',
        age: 'age',
        checksum: 'checksum',
        body: 'body',
    },
};

const registeredMethods = registerdMethods('/routing/ospf/lsa', {
    writableFields: ospfLsaFields.writable,
    readableFields: ospfLsaFields.readable,
});

class OSPFLSA {
    print(data = {}) { return registeredMethods.print(data); }
}

// Properties follow the RouterOS 7 /routing/ospf/lsa CLI reference (read-only).
export default new OSPFLSA();
