import { registerdMethods } from '../../../../utils/methods.js';

const routingStatsStepFields = {
    writable: {},
    readable: {
        running: 'running',
        name: 'name',
        context: 'context',
        pid: 'pid',
        order: 'order',
        runs: 'runs',
        targets: 'targets',
        maxTime: 'max-time',
        curTime: 'cur-time',
        state: 'state',
        sched: 'sched',
    },
};

const methods = registerdMethods('/routing/stats/step', {
    writableFields: routingStatsStepFields.writable,
    readableFields: routingStatsStepFields.readable,
});

class RoutingStatsStep {
    print(data = {}) { return methods.print(data); }
}

// RouterOS 7 read-only flag and properties: R; name, context, pid, order, runs,
// targets, max-time, cur-time, state, sched.
export default new RoutingStatsStep();
