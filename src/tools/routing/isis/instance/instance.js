import { registerdMethods } from '../../../../utils/methods.js';

const isisInstanceFields = {
    writable: {
        name: 'name',
        vrf: 'vrf',
        afi: 'afi',
        systemId: 'system-id',
        areas: 'areas',
        areasMax: 'areas-max',
        inFilterChain: 'in-filter-chain',
        metricType: 'metric-type',
        l1Redistribute: 'l1.redistribute',
        l1OutFilterSelect: 'l1.out-filter-select',
        l1OutFilterChain: 'l1.out-filter-chain',
        l1OriginateDefault: 'l1.originate-default',
        l1LspMaxSize: 'l1.lsp-max-size',
        l1LspMaxAge: 'l1.lsp-max-age',
        l1LspUpdateInterval: 'l1.lsp-update-interval',
        l1LspRefreshInterval: 'l1.lsp-refresh-interval',
        l2Redistribute: 'l2.redistribute',
        l2OutFilterSelect: 'l2.out-filter-select',
        l2OutFilterChain: 'l2.out-filter-chain',
        l2OriginateDefault: 'l2.originate-default',
        l2LspMaxSize: 'l2.lsp-max-size',
        l2LspMaxAge: 'l2.lsp-max-age',
        l2LspUpdateInterval: 'l2.lsp-update-interval',
        l2LspRefreshInterval: 'l2.lsp-refresh-interval',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: { inactive: 'inactive' },
};

const methods = registerdMethods('/routing/isis/instance', {
    writableFields: isisInstanceFields.writable,
    readableFields: isisInstanceFields.readable,
});

class ISISInstances {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// Instance arguments follow the RouterOS 7 /routing/isis/instance CLI reference.
export default new ISISInstances();
