import { registerdMethods } from '../../../utils/methods.js';
import { buildQuery, buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const bridgeNatFields = {
    writable: {
        action: 'action', chain: 'chain', comment: 'comment', disabled: 'disabled',
        log: 'log', logPrefix: 'log-prefix', jumpTarget: 'jump-target',
        newPacketMark: 'new-packet-mark', newPriority: 'new-priority', passthrough: 'passthrough',
        toSrcMacAddress: 'to-src-mac-address', toDstMacAddress: 'to-dst-mac-address',
        toArpReplyMacAddress: 'to-arp-reply-mac-address',
        inInterface: 'in-interface', inBridge: 'in-bridge', outInterface: 'out-interface', outBridge: 'out-bridge',
        inInterfaceList: 'in-interface-list', outInterfaceList: 'out-interface-list',
        inBridgeList: 'in-bridge-list', outBridgeList: 'out-bridge-list',
        srcMacAddress: 'src-mac-address', dstMacAddress: 'dst-mac-address', macProtocol: 'mac-protocol',
        srcAddress: 'src-address', dstAddress: 'dst-address', srcAddress6: 'src-address6', dstAddress6: 'dst-address6',
        srcPort: 'src-port', dstPort: 'dst-port', ipProtocol: 'ip-protocol', packetMark: 'packet-mark', packetType: 'packet-type',
        limit: 'limit', sap8023: '802.3-sap', type8023: '802.3-type',
        arpDstAddress: 'arp-dst-address', arpDstMacAddress: 'arp-dst-mac-address', arpGratuitous: 'arp-gratuitous',
        arpHardwareType: 'arp-hardware-type', arpOpcode: 'arp-opcode', arpPacketType: 'arp-packet-type',
        arpSrcAddress: 'arp-src-address', arpSrcMacAddress: 'arp-src-mac-address',
        vlanId: 'vlan-id', vlanPriority: 'vlan-priority', vlanEncap: 'vlan-encap',
        stpType: 'stp-type', stpFlags: 'stp-flags', stpRootPriority: 'stp-root-priority',
        stpRootAddress: 'stp-root-address', stpRootCost: 'stp-root-cost', stpSenderPriority: 'stp-sender-priority',
        stpSenderAddress: 'stp-sender-address', stpPort: 'stp-port', stpMsgAge: 'stp-msg-age',
        stpMaxAge: 'stp-max-age', stpHelloTime: 'stp-hello-time', stpForwardDelay: 'stp-forward-delay',
        ingressPriority: 'ingress-priority', tlsHost: 'tls-host', placeBefore: 'place-before',
    },
    readable: { bytes: 'bytes', packets: 'packets', dynamic: 'dynamic', invalid: 'invalid', inactive: 'inactive' },
};

const findFields = { ...bridgeNatFields.writable, ...bridgeNatFields.readable };

const base = registerdMethods('/interface bridge nat', {
    writableFields: bridgeNatFields.writable,
    readableFields: bridgeNatFields.readable,
});

const registeredMethods = {
    ...base,
    move: ({ where = {}, destination } = {}) => {
        const c = checkValidData(where, findFields); const d = checkValidData({ destination }, { destination: 'destination' });
        return { command: buildQueryFind('/interface bridge nat move', c.validData, d.validData), error: [c.fieldsError, d.fieldsError].filter(Boolean) };
    },
    resetCounters: (data = {}) => { const r = checkValidData(data, findFields); return { command: buildQueryFind('/interface bridge nat reset-counters', r.validData), error: r.fieldsError }; },
    resetCountersAll: () => ({ command: '/interface bridge nat reset-counters-all', error: '' }),
    print: ({ where = {}, detail, all, static: staticEntries, dynamic, stats, countOnly } = {}) => {
        const r = checkValidData(where, findFields);
        const options = [all && 'all', staticEntries && 'static', dynamic && 'dynamic', stats && 'stats', countOnly && 'count-only'].filter(Boolean).join(' ');
        return { command: buildQuery(`/interface bridge nat print${options ? ` ${options}` : ''}`, r.validData, true, { detail }), error: r.fieldsError };
    },
};

class BridgeNat {
    add(d) { return registeredMethods.add(d); } set(d) { return registeredMethods.set(d); }
    remove(d) { return registeredMethods.remove(d); } enable(d) { return registeredMethods.enable(d); }
    disable(d) { return registeredMethods.disable(d); } move(d) { return registeredMethods.move(d); }
    resetCounters(d) { return registeredMethods.resetCounters(d); } resetCountersAll() { return registeredMethods.resetCountersAll(); }
    print(d = {}) { return registeredMethods.print(d); }
}
// Bridge NAT shares Layer 2 matchers with bridge filter and adds MAC translation actions.
export default new BridgeNat();
