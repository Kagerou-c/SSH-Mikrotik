import { registerdMethods } from '../../../utils/methods.js';

const simpleQueueFields = {
    // Writable properties — used by add, set
    writable: {
        name: 'name',
        target: 'target',
        interface: 'interface',
        parent: 'parent',
        disabled: 'disabled',
        comment: 'comment',
        dstAddress: 'dst-address',
        packetMarks: 'packet-marks',
        time: 'time',
        bucketSize: 'bucket-size',
        priority: 'priority',
        queue: 'queue',
        limitAt: 'limit-at',
        maxLimit: 'max-limit',
        burstLimit: 'burst-limit',
        burstThreshold: 'burst-threshold',
        burstTime: 'burst-time',
        totalQueue: 'total-queue',
        totalLimitAt: 'total-limit-at',
        totalMaxLimit: 'total-max-limit',
        totalBurstLimit: 'total-burst-limit',
        totalBurstThreshold: 'total-burst-threshold',
        totalBurstTime: 'total-burst-time',
        placeBefore: 'place-before',
    },
    // Read-only properties — only for find/where
    readable: {
        dynamic: 'dynamic',
        invalid: 'invalid',
        bytes: 'bytes',
        packets: 'packets',
        rate: 'rate',
        packetRate: 'packet-rate',
        queuedBytes: 'queued-bytes',
        queuedPackets: 'queued-packets',
        dropped: 'dropped',
        borrows: 'borrows',
        lends: 'lends',
        pcqQueues: 'pcq-queues',
        totalRate: 'total-rate',
        totalPacketRate: 'total-packet-rate',
        totalBytes: 'total-bytes',
        totalPackets: 'total-packets',
        totalQueuedBytes: 'total-queued-bytes',
        totalQueuedPackets: 'total-queued-packets',
        totalDropped: 'total-dropped',
        totalLends: 'total-lends',
        totalBorrows: 'total-borrows',
        totalPcqQueues: 'total-pcq-queues',
    },
};

const registeredMethods = registerdMethods('/queue simple', {
    writableFields: simpleQueueFields.writable,
    readableFields: simpleQueueFields.readable,
});

class SimpleQueue {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new SimpleQueue();

// Backward compat
export const addSimpleQueue = (connOrData, maybeData) => {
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

export const testSimpleQueue = (d) => {
    const query = registeredMethods[d.type];
    if (!query) throw new Error('invalid data');
    return query(d);
};
