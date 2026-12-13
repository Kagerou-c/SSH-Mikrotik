import { registerdMethods } from "../../../../utils/methods";

const trafficFlowMonitorFields = {
    readable: {
        finishedFlows: 'finished-flows',
        activeFlows: 'active-flows',
        unmanagedPackets: 'unmanaged-packets',
        unmanagedBytes: 'unmanaged-bytes',
    },
    writable: {}
}

const monitorMethods = registerdMethods('/ip traffic-flow monitor', {
    writableFields: trafficFlowMonitorFields.writable,
    readableFields: trafficFlowMonitorFields.readable
});

class trafficFlowMonitor {
    monitor(data) { return monitorMethods.monitor(data) }
}

export default new trafficFlowMonitor()