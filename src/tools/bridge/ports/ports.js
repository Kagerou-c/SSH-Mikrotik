import { registerdMethods } from '../../../utils/methods.js';
import { buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const bridgePortFields = {
    writable: {
        autoIsolate: 'auto-isolate',
        bpduGuard: 'bpdu-guard',
        bridge: 'bridge',
        broadcastFlood: 'broadcast-flood',
        disabled: 'disabled',
        edge: 'edge',
        fastLeave: 'fast-leave',
        frameTypes: 'frame-types',
        horizon: 'horizon',
        hw: 'hw',
        ingressFiltering: 'ingress-filtering',
        internalPathCost: 'internal-path-cost',
        interface: 'interface',
        learn: 'learn',
        multicastRouter: 'multicast-router',
        mvrpApplicantState: 'mvrp-applicant-state',
        mvrpRegistrarState: 'mvrp-registrar-state',
        pvid: 'pvid',
        pointToPoint: 'point-to-point',
        priority: 'priority',
        pathCost: 'path-cost',
        restrictedRole: 'restricted-role',
        restrictedTcn: 'restricted-tcn',
        tagStacking: 'tag-stacking',
        trusted: 'trusted',
        trustedArp: 'trusted-arp',
        trustedDhcpv6: 'trusted-dhcpv6',
        trustedIpsg: 'trusted-ipsg',
        trustedRa: 'trusted-ra',
        unknownMulticastFlood: 'unknown-multicast-flood',
        unknownUnicastFlood: 'unknown-unicast-flood',
    },
    readable: {
        actualPathCost: 'actual-path-cost',
        designatedBridgeId: 'designated-bridge-id',
        designatedCost: 'designated-cost',
        designatedInternalCost: 'designated-internal-cost',
        designatedMessageAge: 'designated-message-age',
        designatedMaxAge: 'designated-max-age',
        designatedPortId: 'designated-port-id',
        designatedRemainingHops: 'designated-remaining-hops',
        debugInfo: 'debug-info',
        discardTransitions: 'discard-transitions',
        dynamic: 'dynamic',
        edgePort: 'edge-port',
        edgePortDiscovery: 'edge-port-discovery',
        externalFdb: 'external-fdb',
        forwarding: 'forwarding',
        hwOffload: 'hw-offload',
        hwOffloadGroup: 'hw-offload-group',
        inactive: 'inactive',
        internalRootPathCost: 'internal-root-path-cost',
        lastTopologyChange: 'last-topology-change',
        learning: 'learning',
        managed: 'managed',
        parent: 'parent',
        pointToPointPort: 'point-to-point-port',
        portId: 'port-id',
        registeredVlanIds: 'registered-vlan-ids',
        role: 'role',
        rootPathCost: 'root-path-cost',
        sendingRstp: 'sending-rstp',
        status: 'status',
        topologyChanges: 'topology-changes',
        txBpdu: 'tx-bpdu',
        txTc: 'tx-tc',
        rxBpdu: 'rx-bpdu',
        rxTc: 'rx-tc',
        declaredVlanIds: 'declared-vlan-ids',
        forwardTransitions: 'forward-transitions',
        hostMoves: 'host-moves',
    },
    monitorReadable: {
        interface: 'interface',
        status: 'status',
        portId: 'port-id',
        role: 'role',
        edgePort: 'edge-port',
        edgePortDiscovery: 'edge-port-discovery',
        pointToPointPort: 'point-to-point-port',
        externalFdb: 'external-fdb',
        sendingRstp: 'sending-rstp',
        learning: 'learning',
        forwarding: 'forwarding',
        actualPathCost: 'actual-path-cost',
        rootPathCost: 'root-path-cost',
        internalRootPathCost: 'internal-root-path-cost',
        designatedBridgeId: 'designated-bridge-id',
        designatedCost: 'designated-cost',
        designatedInternalCost: 'designated-internal-cost',
        designatedPortId: 'designated-port-id',
        designatedMessageAge: 'designated-message-age',
        designatedMaxAge: 'designated-max-age',
        designatedRemainingHops: 'designated-remaining-hops',
        txRxBpdu: 'tx-rx-bpdu',
        discardTransitions: 'discard-transitions',
        forwardTransitions: 'forward-transitions',
        txRxTc: 'tx-rx-tc',
        topologyChanges: 'topology-changes',
        lastTopologyChange: 'last-topology-change',
        multicastRouter: 'multicast-router',
        hwOffloadGroup: 'hw-offload-group',
        declaredVlanIds: 'declared-vlan-ids',
        registeredVlanIds: 'registered-vlan-ids',
    },
};

const findFields = { ...bridgePortFields.writable, ...bridgePortFields.readable };

const baseMethods = registerdMethods('/interface bridge port', {
    writableFields: bridgePortFields.writable,
    readableFields: bridgePortFields.readable,
});

const registeredMethods = {
    ...baseMethods,

    monitor: ({ where = {}, once = true } = {}) => {
        const result = checkValidData(where, findFields);
        const command = buildQueryFind('/interface bridge port monitor', result.validData);
        return {
            command: `${command}${once ? ' once' : ''}`,
            error: result.fieldsError,
        };
    },
};

class BridgePort {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
    monitor(data = {}) { return registeredMethods.monitor(data); }
}

// Properties: auto-isolate, bpdu-guard, bridge, broadcast-flood, disabled,
// edge, fast-leave, frame-types, horizon, hw, ingress-filtering, internal-path-cost,
// interface, learn, multicast-router, mvrp-applicant-state,
// mvrp-registrar-state, pvid, point-to-point, priority, path-cost,
// restricted-role, restricted-tcn, tag-stacking, trusted, trusted-ipsg, trusted-arp,
// trusted-dhcpv6, trusted-ra, unknown-multicast-flood,
// unknown-unicast-flood. Read-only and monitor properties are listed in maps.

export default new BridgePort();
