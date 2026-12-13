import { registerdMethods } from '../../../../utils/methods.js';

const pimsmIgmpInterfaceTemplateFields = {
    writable: {
        instance: 'instance',
        interfaces: 'interfaces',
        robustness: 'robustness',
        queryInterval: 'query-interval',
        queryResponseInterval: 'query-response-interval',
        lastMemberQueryInterval: 'last-member-query-interval',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {},
};

const methods = registerdMethods('/routing/pimsm/igmp-interface-template', {
    writableFields: pimsmIgmpInterfaceTemplateFields.writable,
    readableFields: pimsmIgmpInterfaceTemplateFields.readable,
});

class PIMSMIGMPInterfaceTemplate {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 igmp-interface-template properties: instance, interfaces, robustness,
// query-interval, query-response-interval, last-member-query-interval, comment, disabled.
export default new PIMSMIGMPInterfaceTemplate();
