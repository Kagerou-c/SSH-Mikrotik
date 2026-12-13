import { registerdMethods } from '../../../../utils/methods.js';

const pimsmInterfaceFields = {
    writable: {},
    readable: {
        dynamic: 'dynamic',
        pimEnabled: 'pim-enabled',
        gmpEnabled: 'gmp-enabled',
        designatedRouter: 'designated-router',
        joinTracking: 'join-tracking',
        instance: 'instance',
        interface: 'interface',
        address: 'address',
        pimPriority: 'pim.priority',
        pimPropagationDelay: 'pim.propagation-delay',
        pimOverrideInterval: 'pim.override-interval',
        gmpRobustness: 'gmp.robustness',
        gmpQueryInterval: 'gmp.query-interval',
        gmpQueryResponseInterval: 'gmp.query-response-interval',
        gmpLastMemberQueryInterval: 'gmp.last-member-query-interval',
        gmpQuerier: 'gmp.querier',
        gmpStateRobustness: 'gmp.state.robustness',
        gmpStateQueryInterval: 'gmp.state.query-interval',
    },
};

const methods = registerdMethods('/routing/pimsm/interface', {
    writableFields: pimsmInterfaceFields.writable,
    readableFields: pimsmInterfaceFields.readable,
});

class PIMSMInterface {
    print(data = {}) { return methods.print(data); }
}

// Read-only RouterOS 7 flags and properties follow /routing/pimsm/interface.
export default new PIMSMInterface();
