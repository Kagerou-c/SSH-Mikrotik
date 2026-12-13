import { registerdMethods } from '../../../utils/methods.js';

const queueTreeFields = {
    // Writable properties — used by add, set
    writable: {
        name: 'name',
        parent: 'parent',
        packetMark: 'packet-mark',
        disabled: 'disabled',
        comment: 'comment',
        queue: 'queue',
        priority: 'priority',
        limitAt: 'limit-at',
        maxLimit: 'max-limit',
        burstLimit: 'burst-limit',
        burstThreshold: 'burst-threshold',
        burstTime: 'burst-time',
        bucketSize: 'bucket-size',
        placeBefore: 'place-before',
    },
    // Read-only properties — only for find/where
    readable: {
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
    },
};

const registeredMethods = registerdMethods('/queue tree', {
    writableFields: queueTreeFields.writable,
    readableFields: queueTreeFields.readable,
});

class QueueTree {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new QueueTree();

// Backward compat
export const addQueueTree = (connOrData, maybeData) => {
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

export const testQueueTree = (d) => {
    const query = registeredMethods[d.type];
    if (!query) throw new Error('invalid data');
    return query(d);
};
