import { checkValidData } from '../../../utils/check-valid-data.js';
import { buildQuery } from '../../../utils/buildQuery.js';

const cloudFields = {
    writable: {
        ddnsEnabled: 'ddns-enabled',
        ddnsUpdateInterval: 'ddns-update-interval',
        updateTime: 'update-time',
        backToHomeVpn: 'back-to-home-vpn',
        vpnPreferRelayCode: 'vpn-prefer-relay-code',
    },
    readable: {
        publicAddress: 'public-address',
        publicAddressIpv6: 'public-address-ipv6',
        dnsName: 'dns-name',
        status: 'status',
        vpnDnsName: 'vpn-dns-name',
        vpnPort: 'vpn-port',
        vpnStatus: 'vpn-status',
        vpnRelayRtts: 'vpn-relay-rtts',
        vpnRelayIpv4Status: 'vpn-relay-ipv4-status',
        vpnRelayIpv6Status: 'vpn-relay-ipv6-status',
        vpnRelayRegions: 'vpn-relay-regions',
        vpnRelayAddresses: 'vpn-relay-addresses',
        vpnRelayAddressesIpv6: 'vpn-relay-addresses-ipv6',
        vpnPrivateKey: 'vpn-private-key',
        vpnPublicKey: 'vpn-public-key',
        vpnPeerPrivateKey: 'vpn-peer-private-key',
        vpnPeerPublicKey: 'vpn-peer-public-key',
        vpnInterface: 'vpn-interface',
        vpnWireguardClientConfig: 'vpn-wireguard-client-config',
        vpnWireguardClientConfigQrcode: 'vpn-wireguard-client-config-qrcode',
        warning: 'warning',
    },
};

const registeredMethods = {
    set(data = {}) {
        const result = checkValidData(data, cloudFields.writable);
        return { command: buildQuery('/ip cloud set', result.validData), error: result.fieldsError };
    },
    print: ({ where = {}, detail = true } = {}) => {
        const fields = { ...cloudFields.writable, ...cloudFields.readable };
        const result = checkValidData(where, fields);
        return { command: buildQuery('/ip cloud print', result.validData, true, { detail }), error: result.fieldsError };
    },
};

class Cloud {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Writable cloud settings and read-only fields follow RouterOS 7.26 /ip cloud.
export default new Cloud();
