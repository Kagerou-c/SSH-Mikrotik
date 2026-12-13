import { registerdMethods } from '../../../../utils/methods.js';

const ripInterfaceTemplateFields = {
    writable: {
        instance: 'instance',
        interfaces: 'interfaces',
        sourceAddresses: 'source-addresses',
        cost: 'cost',
        splitHorizon: 'split-horizon',
        poisonReverse: 'poison-reverse',
        keyChain: 'key-chain',
        password: 'password',
        mode: 'mode',
        useBfd: 'use-bfd',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {},
};

const methods = registerdMethods('/routing/rip/interface-template', {
    writableFields: ripInterfaceTemplateFields.writable,
    readableFields: ripInterfaceTemplateFields.readable,
});

class RIPInterfaceTemplate {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 interface-template properties: instance, interfaces, source-addresses,
// cost, split-horizon, poison-reverse, key-chain, password, mode, use-bfd,
// comment, disabled.
export default new RIPInterfaceTemplate();
