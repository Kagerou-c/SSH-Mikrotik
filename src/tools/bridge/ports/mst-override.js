import { registerdMethods } from '../../../utils/methods.js';

const mstOverrideFields = {
    writable: {
        disabled: 'disabled',
        internalPathCost: 'internal-path-cost',
        identifier: 'identifier',
        priority: 'priority',
        interface: 'interface',
    },
    readable: {
        disabled: 'disabled',
        internalPathCost: 'internal-path-cost',
        identifier: 'identifier',
        priority: 'priority',
        interface: 'interface',
        port: 'port',
        status: 'status',
        portId: 'port-id',
        role: 'role',
        learning: 'learning',
        forwarding: 'forwarding',
        internalRootPathCost: 'internal-root-path-cost',
        designatedBridge: 'designated-bridge',
        designatedInternalCost: 'designated-internal-cost',
        designatedPortId: 'designated-port-id',
        designatedRemainingHops: 'designated-remaining-hops',
        txRxBpdu: 'tx-rx-bpdu',
        discardTransitions: 'discard-transitions',
        forwardTransitions: 'forward-transitions',
        txRxTc: 'tx-rx-tc',
        topologyChanges: 'topology-changes',
    },
    monitor: {
        port: 'port',
        status: 'status',
        identifier: 'identifier',
        portId: 'port-id',
        role: 'role',
        learning: 'learning',
        forwarding: 'forwarding',
        internalRootPathCost: 'internal-root-path-cost',
        designatedBridge: 'designated-bridge',
        designatedInternalCost: 'designated-internal-cost',
        designatedPortId: 'designated-port-id',
        designatedRemainingHops: 'designated-remaining-hops',
        txRxBpdu: 'tx-rx-bpdu',
        discardTransitions: 'discard-transitions',
        forwardTransitions: 'forward-transitions',
        txRxTc: 'tx-rx-tc',
        topologyChanges: 'topology-changes',
    },
};

const registeredMethods = registerdMethods('/interface bridge port mst-override', {
    writableFields: mstOverrideFields.writable,
    readableFields: mstOverrideFields.readable,
});

class BridgePortMstOverride {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
    monitor(data = {}) { return registeredMethods.monitor(data); }
}

// Configuration: disabled, internal-path-cost, identifier, priority, interface.
// Monitor fields are taken from MikroTik's MST Override monitor example.
export default new BridgePortMstOverride();
