import { registerdMethods } from "../../../../utils/methods";

const trafficFlowIpfixFields = {
    writable: {
        natEvents: 'nat-events',
        firstForwarded: 'first-forwarded',
        lastForwarded: 'last-forwarded',
        sysInitTime: 'sys-init-time',
        packets: 'packets',
        bytes: 'bytes',
        srcPort: 'src-port',
        dstPort: 'dst-port',
        inInterface: 'in-interface',
        outInterface: 'out-interface',
        protocol: 'protocol',
        tos: 'tos',
        tcpFlags: 'tcp-flags',
        dstMacAddress: 'dst-mac-address',
        srcMacAddress: 'src-mac-address',
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        srcAddressMask: 'src-address-mask',
        dstAddressMask: 'dst-address-mask',
        gateway: 'gateway',
        ttl: 'ttl',
        ipHeaderLength: 'ip-header-length',
        isMulticasting: 'is-multicasting',
        ipTotalLength: 'ip-total-length',
        natSrcAddress: 'nat-src-address',
        natDstAddress: 'nat-dst-address',
        natSrcPort: 'nat-src-port',
        natDstPort: 'nat-dst-port',
        natSrcAddress6: 'nat-src-address6',
        natDstAddress6: 'nat-dst-address6',
        natSrcPort6: 'nat-src-port6',
        natDstPort6: 'nat-dst-port6',
        ipv6FlowLabel: 'ipv6-flow-label',
        udpLength: 'udp-length',
        tcpSeqNum: 'tcp-seq-num',
        tcpAckNum: 'tcp-ack-num',
        tcpWindowSize: 'tcp-window-size',
        igmpType: 'igmp-type',
        icmpType: 'icmp-type',
        icmpCode: 'icmp-code',
    },
    readable: {}
}

const methods = registerdMethods('/ip traffic-flow ipfix', {
    writableFields: trafficFlowIpfixFields.writable,
    readableFields: trafficFlowIpfixFields.readable
})

class TrafficFlowIpfix {
    set(data) { return methods.set(data) }
    print(data) { return methods.print(data) }
}

export default new TrafficFlowIpfix()