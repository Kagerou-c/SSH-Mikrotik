import { registerdMethods } from '../../../utils/methods.js';
import { buildQuery, buildQueryFind } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const bondingFields = {
    // Writable bonding settings from MikroTik documentation.
    writable: {
        arp: 'arp',
        arpInterval: 'arp-interval',
        arpIpTargets: 'arp-ip-targets',
        comment: 'comment',
        disabled: 'disabled',
        downDelay: 'down-delay',
        forcedMacAddress: 'forced-mac-address',
        lacpMode: 'lacp-mode',
        lacpRate: 'lacp-rate',
        lacpUserKey: 'lacp-user-key',
        linkMonitoring: 'link-monitoring',
        minLinks: 'min-links',
        miiInterval: 'mii-interval',
        mlagId: 'mlag-id',
        mode: 'mode',
        mtu: 'mtu',
        name: 'name',
        primary: 'primary',
        slaves: 'slaves',
        transmitHashPolicy: 'transmit-hash-policy',
        upDelay: 'up-delay',
    },
    // Read-only interface properties. MAC address is assigned by RouterOS
    // unless forced-mac-address is configured.
    readable: {
        dynamic: 'dynamic',
        invalid: 'invalid',
        l2mtu: 'l2mtu',
        macAddress: 'mac-address',
        running: 'running',
    },
};

const findFields = { ...bondingFields.writable, ...bondingFields.readable };

const baseMethods = registerdMethods('/interface bonding', {
    writableFields: bondingFields.writable,
    readableFields: bondingFields.readable,
});

const registeredMethods = {
    ...baseMethods,

    monitor: ({ where = {}, once = true } = {}) => {
        const result = checkValidData(where, findFields);
        const monitorCommand = buildQueryFind('/interface bonding monitor', result.validData);
        return {
            command: `${monitorCommand}${once ? ' once' : ''}`,
            error: result.fieldsError,
        };
    },

    monitorSlaves: ({ bond, once = true } = {}) => {
        if (!bond) throw new Error("'bond' wajib diisi untuk monitor-slaves");

        const result = checkValidData({ bond }, { bond: 'bond' });
        const monitorSlavesCommand = buildQuery('/interface bonding monitor-slaves', result.validData).replace(/^bond=/, '');
        return {
            command: `${monitorSlavesCommand}${once ? ' once' : ''}`,
            error: result.fieldsError,
        };
    },
};

class Bonding {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
    monitor(data = {}) { return registeredMethods.monitor(data); }
    monitorSlaves(data = {}) { return registeredMethods.monitorSlaves(data); }
}

export default new Bonding();

export const testBonding = (data) => {
    const method = registeredMethods[data.type];
    if (!method) throw new Error(`Metode bonding '${data.type}' tidak didukung`);
    return method(data);
};
