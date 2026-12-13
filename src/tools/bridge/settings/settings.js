import { buildQuery } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const bridgeSettingsFields = {
    writable: {
        useIpFirewall: 'use-ip-firewall',
        useIpFirewallForVlan: 'use-ip-firewall-for-vlan',
        useIpFirewallForPppoe: 'use-ip-firewall-for-pppoe',
        allowFastPath: 'allow-fast-path',
    },
    readable: {
        bridgeFastPathActive: 'bridge-fast-path-active',
        bridgeFastPathPackets: 'bridge-fast-path-packets',
        bridgeFastPathBytes: 'bridge-fast-path-bytes',
        bridgeFastForwardPackets: 'bridge-fast-forward-packets',
        bridgeFastForwardBytes: 'bridge-fast-forward-bytes',
    },
};

const registeredMethods = {
    set: (data) => {
        const result = checkValidData(data, bridgeSettingsFields.writable);
        return {
            command: buildQuery('/interface bridge settings set', result.validData),
            error: result.fieldsError,
        };
    },

    print: ({ detail } = {}) => ({
        command: buildQuery('/interface bridge settings print', {}, false, { detail: detail ?? false }),
        error: '',
    }),
};

class BridgeSettings {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Writable settings and read-only fast-path counters follow the RouterOS CLI reference.
export default new BridgeSettings();
