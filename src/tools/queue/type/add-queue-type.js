import { buildQuery, buildQueryFind, buildQueryWhere } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const queueTypeFields = {
    // Writable properties — used by add, set
    writable: {
        name: 'name',
        kind: 'kind',
        bfifoLimit: 'bfifo-limit',
        pfifoLimit: 'pfifo-limit',
        mqPfifoLimit: 'mq-pfifo-limit',
        redLimit: 'red-limit',
        redMinThreshold: 'red-min-threshold',
        redMaxThreshold: 'red-max-threshold',
        redBurst: 'red-burst',
        redAvgPacket: 'red-avg-packet',
        sfqPerturb: 'sfq-perturb',
        sfqAllot: 'sfq-allot',
        pcqRate: 'pcq-rate',
        pcqLimit: 'pcq-limit',
        pcqTotalLimit: 'pcq-total-limit',
        pcqClassifier: 'pcq-classifier',
        pcqBurstRate: 'pcq-burst-rate',
        pcqBurstThreshold: 'pcq-burst-threshold',
        pcqBurstTime: 'pcq-burst-time',
        pcqSrcAddressMask: 'pcq-src-address-mask',
        pcqDstAddressMask: 'pcq-dst-address-mask',
        pcqSrcAddress6Mask: 'pcq-src-address6-mask',
        pcqDstAddress6Mask: 'pcq-dst-address6-mask',
        codelCeThreshold: 'codel-ce-threshold',
        codelEcn: 'codel-ecn',
        codelInterval: 'codel-interval',
        codelLimit: 'codel-limit',
        codelTarget: 'codel-target',
        fqCodelCeThreshold: 'fq-codel-ce-threshold',
        fqCodelEcn: 'fq-codel-ecn',
        fqCodelFlows: 'fq-codel-flows',
        fqCodelInterval: 'fq-codel-interval',
        fqCodelLimit: 'fq-codel-limit',
        fqCodelMemlimit: 'fq-codel-memlimit',
        fqCodelQuantum: 'fq-codel-quantum',
        fqCodelTarget: 'fq-codel-target',
        cakeAckFilter: 'cake-ack-filter',
        cakeAtm: 'cake-atm',
        cakeAutorateIngress: 'cake-autorate-ingress',
        cakeBandwidth: 'cake-bandwidth',
        cakeDiffserv: 'cake-diffserv',
        cakeFlowmode: 'cake-flowmode',
        cakeMemlimit: 'cake-memlimit',
        cakeMpu: 'cake-mpu',
        cakeNat: 'cake-nat',
        cakeOverhead: 'cake-overhead',
        cakeOverheadScheme: 'cake-overhead-scheme',
        cakeRtt: 'cake-rtt',
        cakeRttScheme: 'cake-rtt-scheme',
        cakeWash: 'cake-wash',
    },
    // Read-only properties — only for find/where
    readable: {
        default: 'default',
        builtin: 'builtin',
    },
};

// Composed field maps
const addFields = queueTypeFields.writable;
const setFields = queueTypeFields.writable;
const findFields = { ...queueTypeFields.writable, ...queueTypeFields.readable };
const whereFields = { ...queueTypeFields.writable, ...queueTypeFields.readable };

const registeredMethods = {
    add: (data) => {
        const result = checkValidData(data, addFields);
        return {
            command: buildQuery('/queue type add', result.validData),
            error: result.fieldsError,
        };
    },

    set: ({ currentData, newData }) => {
        const currentResult = checkValidData(currentData, findFields);
        const newResult = checkValidData(newData, setFields);
        return {
            command: buildQueryFind('/queue type set', currentResult.validData, newResult.validData),
            error: [currentResult.fieldsError, newResult.fieldsError].filter(Boolean),
        };
    },

    remove: (data) => {
        const result = checkValidData(data, findFields);
        return {
            command: buildQueryFind('/queue type remove', result.validData),
            error: result.fieldsError,
        };
    },

    /**
     * Menampilkan daftar Queue Type RouterOS.
     * 
     * @param {Object} [options={}] - Parameter query print
     * @param {Object} [options.where={}] - Filter pencarian
     * @param {boolean|'yes'|'detail'} [options.detail] - Flag opsi detail output (/queue type print detail)
     * @param {boolean|'yes'|'detail'} [options.details] - Alias untuk options.detail
     * @returns {{ command: string, error: string }}
     */
    print: ({ where = {}, detail, details } = {}) => {
        const result = checkValidData(where, whereFields);
        return {
            command: buildQueryWhere('/queue type print', result.validData, { detail: detail ?? details }),
            error: result.fieldsError,
        };
    },
};

class QueueType {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new QueueType();

// Backward compat
export const addQueueType = (connOrData, maybeData) => {
    if (maybeData !== undefined && typeof connOrData?.execCommand === 'function') {
        const conn = connOrData;
        const data = Array.isArray(maybeData) ? maybeData : [maybeData];
        return Promise.allSettled(data.map(async (d) => {
            const queryObj = registeredMethods.add(d);
            const res = await conn.execCommand(queryObj.command);
            const error = res.stderr?.trim();
            if (error) throw new Error(error);
            return { status: 'success', message: res.stdout || null };
        })).then(results => results.map(r => r.status === 'fulfilled' ? r.value : { status: 'error', message: r.reason?.message || String(r.reason) }));
    }
    return registeredMethods.add(connOrData);
};

export const testQueueType = (d) => {
    const query = registeredMethods[d.type];
    if (!query) throw new Error('invalid data');
    return query(d);
};
