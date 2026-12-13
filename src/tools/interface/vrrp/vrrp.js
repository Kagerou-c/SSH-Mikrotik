import { registerdMethods } from '../../../utils/methods.js';

const vrrpFields = {
    // Writable settings documented by MikroTik.
    writable: {
        arp: 'arp',
        arpTimeout: 'arp-timeout',
        authentication: 'authentication',
        comment: 'comment',
        connectionTrackingMode: 'connection-tracking-mode',
        connectionTrackingPort: 'connection-tracking-port',
        groupAuthority: 'group-authority',
        interface: 'interface',
        interval: 'interval',
        name: 'name',
        onBackup: 'on-backup',
        onFail: 'on-fail',
        onMaster: 'on-master',
        password: 'password',
        preemptionMode: 'preemption-mode',
        priority: 'priority',
        remoteAddress: 'remote-address',
        syncConnectionTracking: 'sync-connection-tracking',
        v3Protocol: 'v3-protocol',
        version: 'version',
        vrid: 'vrid',
    },
    // Read-only values shown by MikroTik and the supplied detailed output.
    readable: {
        backup: 'backup',
        disabled: 'disabled',
        failure: 'failure',
        grpAuthority: 'grp-authority',
        grpMember: 'grp-member',
        invalid: 'invalid',
        macAddress: 'mac-address',
        master: 'master',
        mtu: 'mtu',
        running: 'running',
    },
};

const registeredMethods = registerdMethods('/interface vrrp', {
    writableFields: vrrpFields.writable,
    readableFields: vrrpFields.readable,
});

class VRRP {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
    monitor(data = {}) { return registeredMethods.monitor(data); }
}

export default new VRRP();

// Backward compat
export const addVRRP = (data) => registeredMethods.add(data);
export const testVRRP = (data) => registeredMethods.add(data);
