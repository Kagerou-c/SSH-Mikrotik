import { registerdMethods } from '../../utils/methods.js';
import { buildQueryFind } from '../../utils/buildQuery.js';
import { checkValidData } from '../../utils/check-valid-data.js';

// Keep the SDK's camelCase input style and map it to RouterOS property names.

const bridgeFields = {
    // Writable properties — used by add, set
    writable: {
        bridgeName: 'name',
        name: 'name',
        disabled: 'disabled',
        comment: 'comment',
        adminMac: 'admin-mac',
        ageingTime: 'ageing-time',
        arp: 'arp',
        arpTimeout: 'arp-timeout',
        autoMac: 'auto-mac',
        dhcpAgentCircuitId: 'dhcp-agent-circuit-id',
        dhcpAgentRemoteId: 'dhcp-agent-remote-id',
        dhcpSnooping: 'dhcp-snooping',
        dhcpSnoopingVlanIds: 'dhcp-snooping-vlan-ids',
        dhcpSnoopingOption82Policy: 'dhcp-snooping-option82-policy',
        arpInspection: 'arp-inspection',
        ipSourceGuard: 'ip-source-guard',
        dhcpv6AgentCircuitId: 'dhcpv6-agent-circuit-id',
        dhcpv6AgentRemoteId: 'dhcpv6-agent-remote-id',
        dhcpv6Snooping: 'dhcpv6-snooping',
        etherType: 'ether-type',
        fastForward: 'fast-forward',
        forwardDelay: 'forward-delay',
        forwardReservedAddresses: 'forward-reserved-addresses',
        frameTypes: 'frame-types',
        igmpSnooping: 'igmp-snooping',
        igmpVersion: 'igmp-version',
        ingressFiltering: 'ingress-filtering',
        lastMemberInterval: 'last-member-interval',
        lastMemberQueryInterval: 'last-member-query-interval',
        lastMemberQueryCount: 'last-member-query-count',
        maxHops: 'max-hops',
        maxLearnedEntries: 'max-learned-entries',
        maxMessageAge: 'max-message-age',
        membershipInterval: 'membership-interval',
        mldVersion: 'mld-version',
        mtu: 'mtu',
        multicastQuerier: 'multicast-querier',
        querierUsesBridgeAddress: 'querier-uses-bridge-address',
        multicastRouter: 'multicast-router',
        portCostMode: 'port-cost-mode',
        priority: 'priority',
        protocolMode: 'protocol-mode',
        pvid: 'pvid',
        querierInterval: 'querier-interval',
        queryInterval: 'query-interval',
        queryResponseInterval: 'query-response-interval',
        regionName: 'region-name',
        regionRevision: 'region-revision',
        raGuard: 'ra-guard',
        startupQueryCount: 'startup-query-count',
        startupQueryInterval: 'startup-query-interval',
        transmitHoldCount: 'transmit-hold-count',
        vlanFiltering: 'vlan-filtering',
        mvrp: 'mvrp',
        mlagPeerPort: 'mlag-peer-port',
        mlagPriority: 'mlag-priority',
        mlagHeartbeat: 'mlag-heartbeat',
        mlagInitDelay: 'mlag-init-delay',
        mlagLacpFallback: 'mlag-lacp-fallback',
    },
    // Read-only properties — only for find/where (not settable)
    readable: {
        macAddress: 'mac-address',
        managed: 'managed',
        dynamic: 'dynamic',
        running: 'running',
        actualMtu: 'actual-mtu',
        l2mtu: 'l2mtu',
    },
};

const monitorSelectorFields = { name: 'name' };

const baseMethods = registerdMethods('/interface bridge', {
    writableFields: bridgeFields.writable,
    readableFields: bridgeFields.readable,
});

const registeredMethods = {
    ...baseMethods,

    monitor: ({ where = {}, once = true } = {}) => {
        const result = checkValidData(where, monitorSelectorFields);
        return {
            command: `${buildQueryFind('/interface bridge monitor', result.validData)}${once ? ' once' : ''}`,
            error: result.fieldsError,
        };
    },
};

class Bridge {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
    monitor(data = {}) { return registeredMethods.monitor(data); }
}

export default new Bridge();

// Backward compat — old name
export const addBridge = (data) => registeredMethods.add(data);
export const testBridge = (data) => registeredMethods.add(data);
