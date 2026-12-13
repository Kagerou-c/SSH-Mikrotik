import { registerdMethods } from '../../../utils/methods.js';
import { buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const mstiFields = {
    writable: {
        bridge: 'bridge',
        identifier: 'identifier',
        priority: 'priority',
        vlanMapping: 'vlan-mapping',
        disabled: 'disabled',
    },
    readable: {
        dynamic: 'dynamic',
    },
    monitor: {
        identifier: 'identifier',
        state: 'state',
        currentMacAddress: 'current-mac-address',
        bridgeId: 'bridge-id',
        rootBridge: 'root-bridge',
        regionalRootBridgeId: 'regional-root-bridge-id',
        rootPathCost: 'root-path-cost',
        rootPort: 'root-port',
        portCount: 'port-count',
        designatedPortCount: 'designated-port-count',
        topologyChanges: 'topology-changes',
        lastTopologyChange: 'last-topology-change',
    },
};

const registeredMethods = registerdMethods('/interface bridge msti', {
    writableFields: mstiFields.writable,
    readableFields: mstiFields.readable,
});

registeredMethods.monitor = ({ where = {}, once = true } = {}) => {
    const result = checkValidData(where, { identifier: 'identifier' });
    return {
        command: `${buildQueryFind('/interface bridge msti monitor', result.validData)}${once ? ' once' : ''}`,
        error: result.fieldsError,
    };
};

class BridgeMsti {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
    monitor(data = {}) { return registeredMethods.monitor(data); }
}

// MSTI configuration: bridge, identifier, priority, vlan-mapping.
// Monitor fields are based on the MikroTik MST Instance monitor example.
export default new BridgeMsti();
