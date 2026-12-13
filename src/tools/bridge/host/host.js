import { registerdMethods } from '../../../utils/methods.js';
import { buildQuery } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const bridgeHostFields = {
    writable: {
        macAddress: 'mac-address',
        vid: 'vid',
        interface: 'interface',
        bridge: 'bridge',
        disabled: 'disabled',
    },
    readable: {
        macAddress: 'mac-address',
        vid: 'vid',
        interface: 'interface',
        bridge: 'bridge',
        onInterface: 'on-interface',
        remoteIp: 'remote-ip',
        dhcpv4Ip: 'dhcpv4-ip',
        dhcpv4ServerId: 'dhcpv4-server-id',
        dhcpv4Status: 'dhcpv4-status',
        dhcpv4ExpiresAfter: 'dhcpv4-expires-after',
        disabled: 'disabled',
        invalid: 'invalid',
        dynamic: 'dynamic',
        local: 'local',
        external: 'external',
        aged: 'aged',
        agedPeer: 'aged-peer',
    },
};

const base = registerdMethods('/interface bridge host', {
    writableFields: bridgeHostFields.writable,
    readableFields: bridgeHostFields.readable,
});

const registeredMethods = {
    ...base,
    print: ({ where = {}, detail, all, static: staticEntries, dynamic } = {}) => {
        const result = checkValidData(where, { ...bridgeHostFields.writable, ...bridgeHostFields.readable });
        const options = [all && 'all', staticEntries && 'static', dynamic && 'dynamic'].filter(Boolean).join(' ');
        const command = `/interface bridge host print${options ? ` ${options}` : ''}`;
        return {
            command: buildQuery(command, result.validData, true, { detail }),
            error: result.fieldsError,
        };
    },
};

class BridgeHost {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Static host entry fields: mac-address, vid, interface, bridge, disabled.
// on-interface and host/DHCP flags are read-only fields from the bridge host table.
export default new BridgeHost();
