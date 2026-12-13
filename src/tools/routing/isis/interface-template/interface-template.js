import { registerdMethods } from '../../../../utils/methods.js';

const isisInterfaceTemplateFields = {
    writable: {
        instance: 'instance',
        interfaces: 'interfaces',
        levels: 'levels',
        ptp: 'ptp',
        passive: 'passive',
        ptpHelloInterval: 'ptp.hello-interval',
        ptpHelloMultiplier: 'ptp.hello-multiplier',
        ptpHello3way: 'ptp.hello-3way',
        ptpL1CsnpInterval: 'ptp.l1.csnp-interval',
        ptpL1PsnpInterval: 'ptp.l1.psnp-interval',
        ptpL1Metric: 'ptp.l1.metric',
        ptpL2CsnpInterval: 'ptp.l2.csnp-interval',
        ptpL2PsnpInterval: 'ptp.l2.psnp-interval',
        ptpL2Metric: 'ptp.l2.metric',
        bcastL1HelloInterval: 'bcast.l1.hello-interval',
        bcastL1HelloIntervalDr: 'bcast.l1.hello-interval-dr',
        bcastL1HelloMultiplier: 'bcast.l1.hello-multiplier',
        bcastL1Priority: 'bcast.l1.priority',
        bcastL1CsnpInterval: 'bcast.l1.csnp-interval',
        bcastL1PsnpInterval: 'bcast.l1.psnp-interval',
        bcastL1Metric: 'bcast.l1.metric',
        bcastL2HelloInterval: 'bcast.l2.hello-interval',
        bcastL2HelloIntervalDr: 'bcast.l2.hello-interval-dr',
        bcastL2HelloMultiplier: 'bcast.l2.hello-multiplier',
        bcastL2Priority: 'bcast.l2.priority',
        bcastL2CsnpInterval: 'bcast.l2.csnp-interval',
        bcastL2PsnpInterval: 'bcast.l2.psnp-interval',
        bcastL2Metric: 'bcast.l2.metric',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: { inactive: 'inactive' },
};

const methods = registerdMethods('/routing/isis/interface-template', {
    writableFields: isisInterfaceTemplateFields.writable,
    readableFields: isisInterfaceTemplateFields.readable,
});

class ISISInterfaceTemplates {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// All template arguments follow the RouterOS 7 /routing/isis/interface-template CLI reference.
export default new ISISInterfaceTemplates();
