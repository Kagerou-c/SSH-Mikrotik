import { registerdMethods } from '../../../../utils/methods.js';

const pimsmInterfaceTemplateFields = {
    writable: {
        instance: 'instance',
        interfaces: 'interfaces',
        helloPeriod: 'hello-period',
        helloDelay: 'hello-delay',
        priority: 'priority',
        joinPrunePeriod: 'join-prune-period',
        propagationDelay: 'propagation-delay',
        overrideInterval: 'override-interval',
        joinTrackingSupport: 'join-tracking-support',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        inactive: 'inactive',
    },
};

const methods = registerdMethods('/routing/pimsm/interface-template', {
    writableFields: pimsmInterfaceTemplateFields.writable,
    readableFields: pimsmInterfaceTemplateFields.readable,
});

class PIMSMInterfaceTemplate {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 interface-template properties: instance, interfaces, hello-period,
// hello-delay, priority, join-prune-period, propagation-delay, override-interval,
// join-tracking-support, comment, disabled, inactive.
export default new PIMSMInterfaceTemplate();
