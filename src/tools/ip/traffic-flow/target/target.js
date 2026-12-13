import { registerdMethods } from "../../../../utils/methods";

const trafficFlowTargetFields = {
    writable: {
        disabled: 'disabled',
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        port: 'port',
        version: 'version',
        v9TemplateRefresh: 'v9-template-refresh',
        v9TemplateTimeout: 'v9-template-timeout'
    },
    readable: {}
}

const targetMethods = registerdMethods('/ip traffic-flow target', {
    writableFields: trafficFlowTargetFields.writable,
    readableFields: trafficFlowTargetFields.readable,
})

class trafficFlowTarget {
    add(data) { return targetMethods.add(data) }
    set(data) { return targetMethods.set(data) }
    remove(data) { return targetMethods.remove(data) }
    enable(data) { return targetMethods.enable(data) }
    disable(data) { return targetMethods.disable(data) }
    print(data) { return targetMethods.print(data) }
}

export default new trafficFlowTarget()