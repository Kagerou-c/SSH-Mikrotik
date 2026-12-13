import { registerdMethods } from "../../../utils/methods";
import trafficFlowMonitor from "./monitor/monitor.js"

const trafficFlowFields = {
    writable: {
        enabled: 'enabled',
        interfaces: 'interfaces',
        cacheEntries: 'cache-entries',
        activeFlowTimeout: 'active-flow-timeout',
        inactiveFlowTimeout: 'inactive-flow-timeout',
        packetSampling: 'packet-sampling',
        samplingInterval: 'sampling-interval',
        samplingSpace: 'sampling-space'
    },
    readable: {}
}

const methods = registerdMethods('/ip traffic-flow', {
    writableFields: trafficFlowFields.writable,
    readableFields: trafficFlowFields.readable,
})

class trafficFlow {
    set(data) { return methods.set(data) }
    print(data) { return methods.print(data) }
    monitor(data) { return trafficFlowMonitor.monitor(data) }
}

export default new trafficFlow()