import { registerdMethods } from "../../../utils/methods";

const settingsField = {
    writable: {
        ipForward: 'ip-forward',
        sendRedirect: 'send-redirect',
        acceptSourceRoute: 'accept-source-route',
        acceptRedirects: 'accept-redirects',
        secureRedirects: 'secure-redirects',
        rpFilter: 'rp-filter',
        ipv4MultipathHashPolicy: 'ipv4-multipath-hash-policy',
        tcpSyncookies: 'tcp-syncookies',
        tcpTimestamps: 'tcp-timestamps',
        maxNeighborEntries: 'max-neighbor-entries',
        arpTimeout: 'arp-timeout',
        icmpRateLimit: 'icmp-rate-limit',
        icmpRateMask: 'icmp-rate-mask',
        icmpErrorsUseInboundInterfaceAddress: 'icmp-errors-use-inbound-interface-address',
        ipv4HighFragmentThresh: 'ipv4-high-fragment-thresh',
        ipv4FragmentTime: 'ipv4-fragment-time',
        allowFastPath: 'allow-fast-path',
    },
    readable: {
        ipv4FastPathActive: 'ipv4-fast-path-active',
        ipv4FastPathPackets: 'ipv4-fast-path-packets',
        ipv4FastPathBytes: 'ipv4-fast-path-bytes',
        ipv4FasttrackActive: 'ipv4-fasttrack-active',
        ipv4FasttrackPackets: 'ipv4-fasttrack-packets',
        ipv4FasttrackBytes: 'ipv4-fasttrack-bytes',
    }
}

const methods = registerdMethods('/ip settings', {
    writableFields: settingsField.writable,
    readableFields: settingsField.readable,
})

class Settings{
    set(data){return methods.set(data)}
    print(data){return methods.print(data)}
}

export default new Settings()