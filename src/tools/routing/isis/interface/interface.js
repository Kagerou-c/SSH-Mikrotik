import { registerdMethods } from '../../../../utils/methods.js';

const isisInterfaceFields = {
    writable: {},
    readable: {
        instance: 'instance',
        interface: 'interface',
        ptp: 'ptp',
        helloInterval: 'hello-interval',
        ptpUsage: 'ptp.usage',
        ptp3wayState: 'ptp.3way-state',
        l1PsnpInterval: 'l1.psnp-interval',
        l1CsnpInterval: 'l1.csnp-interval',
        l1Metric: 'l1.metric',
        l1HelloInterval: 'l1.hello-interval',
        l1HelloDrInterval: 'l1.hello-dr-interval',
        l1HelloMultiplier: 'l1.hello-multiplier',
        l1Priority: 'l1.priority',
        l1Passive: 'l1.passive',
        l2PsnpInterval: 'l2.psnp-interval',
        l2CsnpInterval: 'l2.csnp-interval',
        l2Metric: 'l2.metric',
        l2HelloInterval: 'l2.hello-interval',
        l2HelloDrInterval: 'l2.hello-dr-interval',
        l2HelloMultiplier: 'l2.hello-multiplier',
        l2Priority: 'l2.priority',
        l2Passive: 'l2.passive',
        dynamic: 'dynamic',
    },
};

const methods = registerdMethods('/routing/isis/interface', {
    writableFields: isisInterfaceFields.writable,
    readableFields: isisInterfaceFields.readable,
});

class ISISInterfaces {
    print(data = {}) { return methods.print(data); }
}

// The dynamic interface table and all displayed arguments follow the RouterOS 7 CLI reference.
export default new ISISInterfaces();
