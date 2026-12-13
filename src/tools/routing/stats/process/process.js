import { registerdMethods } from '../../../../utils/methods.js';

const routingStatsProcessFields = {
    writable: {},
    readable: {
        abandoned: 'abandoned',
        tasks: 'tasks',
        privateMemBlocks: 'private-mem-blocks',
        sharedMemBlocks: 'shared-mem-blocks',
        pss: 'pss',
        rss: 'rss',
        vms: 'vms',
        retired: 'retired',
        id: 'id',
        pid: 'pid',
        rpid: 'rpid',
        taskCount: 'task-count',
        processTime: 'process-time',
        kernelTime: 'kernel-time',
        inRpcQueue: 'in-rpc-queue',
        outRpcQueue: 'out-rpc-queue',
        curBusy: 'cur-busy',
        maxBusy: 'max-busy',
        curCalc: 'cur-calc',
        maxCalc: 'max-calc',
    },
};

const methods = registerdMethods('/routing/stats/process', {
    writableFields: routingStatsProcessFields.writable,
    readableFields: routingStatsProcessFields.readable,
});

class RoutingStatsProcess {
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 read-only flag and properties: A; tasks, private-mem-blocks,
// shared-mem-blocks, pss, rss, vms, retired, id, pid, rpid, task-count,
// process-time, kernel-time, in-rpc-queue, out-rpc-queue, cur-busy, max-busy,
// cur-calc, max-calc.
export default new RoutingStatsProcess();
