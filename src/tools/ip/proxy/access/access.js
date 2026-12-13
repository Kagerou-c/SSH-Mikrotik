import { registerdMethods } from "../../../../utils/methods.js";
import { checkValidData } from "../../../../utils/check-valid-data.js";
import ProxyAccessResetCounters from "./reset-counters/reset-counters.js";
import ProxyAccessResetCountersAll from "./reset-counters-all/reset-counters-all.js";

const accessFields = {
    writable: {
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        dstPort: 'dst-port',
        dstHost: 'dst-host',
        path: 'path',
        method: 'method',
        localPort: 'local-port',
        action: 'action',
        actionData: 'action-data',
        redirectTo: 'redirect-to',
        disabled: 'disabled',
        comment: 'comment',
        placeBefore: 'place-before',
        copyFrom: 'copy-from',
    },
    readable: {
        hits: 'hits',
        dynamic: 'dynamic',
        invalid: 'invalid',
    },
};

const methods = registerdMethods("/ip proxy access", {
    writableFields: accessFields.writable,
    readableFields: accessFields.readable
});


class ProxyAccess {
    add(data) { return methods.add(data); }
    set(data) { return methods.set(data); }
    remove(data) { return methods.remove(data); }
    enable(data) { return methods.enable(data); }
    disable(data) { return methods.disable(data); }
    print(data = {}) { return methods.print(data); }
    resetCounters(data = {}) {
        const Query = checkValidData(data, { ...accessFields.readable, ...accessFields.writable });
        return {
            command: ProxyAccessResetCounters.resetCounters(Query.validData),
            error: Query.fieldsError
        }
    }
    resetCountersAll() {return ProxyAccessResetCountersAll.resetCountersAll()}
}

// Supports RouterOS v7 action-data and legacy v6 redirect-to along with ordered rule commands.
export default new ProxyAccess();
