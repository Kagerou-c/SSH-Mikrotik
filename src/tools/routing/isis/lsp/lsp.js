import { registerdMethods } from '../../../../utils/methods.js';

const isisLspFields = {
    writable: {},
    readable: {
        instance: 'instance',
        level: 'level',
        lspId: 'lsp-id',
        age: 'age',
        checksum: 'checksum',
        sequence: 'sequence',
        body: 'body',
        inactive: 'inactive',
        dynamic: 'dynamic',
    },
};

const methods = registerdMethods('/routing/isis/lsp', {
    writableFields: isisLspFields.writable,
    readableFields: isisLspFields.readable,
});

class ISISLinkStatePackets {
    print(data = {}) { return methods.print(data); }
}

// The read-only LSP arguments and flags follow the RouterOS 7 CLI reference.
export default new ISISLinkStatePackets();
