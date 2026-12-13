import { registerdMethods } from "../../../../utils/methods.js";
import { checkValidData } from "../../../../utils/check-valid-data.js";
import ProxyCacheResetCounters from "./reset-counters/reset-counters.js";
import ProxyCacheResetCountersAll from "./reset-counters-all/reset-counters-all.js";

const cacheFields = {
    writable: {
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        dstPort: 'dst-port',
        dstHost: 'dst-host',
        path: 'path',
        method: 'method',
        localPort: 'local-port',
        action: 'action',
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

const method = registerdMethods("/ip proxy cache", {
    writableFields: cacheFields.writable,
    readableFields: cacheFields.readable
})
class ProxyCache {
    add(data) { return method.add(data); }
    set(data) { return method.set(data); }
    remove(data) { return method.remove(data); }
    enable(data) { return method.enable(data); }
    disable(data) { return method.disable(data); }
    print(data = {}) { return method.print(data); }
    resetCounters(data = {}) {
        const Query = checkValidData(data, { ...cacheFields.readable, ...cacheFields.writable })
        return {
            command: ProxyCacheResetCounters.resetCounters(Query.validData),
            error: Query.fieldsError
        };
    }
    resetAllCounters() { return ProxyCacheResetCountersAll.resetCountersAll(); }
}

export default new ProxyCache();
