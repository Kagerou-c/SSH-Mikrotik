import { registerdMethods } from '../../../utils/methods.js';

const vlanFields = {
    // Configuration properties: VLAN docs plus the supplied detailed print output.
    writable: {
        arp: 'arp',
        arpTimeout: 'arp-timeout',
        comment: 'comment',
        disabled: 'disabled',
        interface: 'interface',
        l3HwOffloading: 'l3-hw-offloading',
        loopProtect: 'loop-protect',
        loopProtectDisableTime: 'loop-protect-disable-time',
        loopProtectSendInterval: 'loop-protect-send-interval',
        mtu: 'mtu',
        mvrp: 'mvrp',
        name: 'name',
        useServiceTag: 'use-service-tag',
        vlanId: 'vlan-id',
    },
    // Read-only or status properties shown by detailed VLAN output.
    readable: {
        actualMtu: 'actual-mtu',
        dynamic: 'dynamic',
        invalid: 'invalid',
        l2mtu: 'l2mtu',
        loopProtectStatus: 'loop-protect-status',
        macAddress: 'mac-address',
        running: 'running',
    },
};

const registeredMethods = registerdMethods('/interface vlan', {
    writableFields: vlanFields.writable,
    readableFields: vlanFields.readable,
});

class VLAN {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
    monitor(data = {}) { return registeredMethods.monitor(data); }
}

export default new VLAN();

// Backward compat
export const addVLAN = (data) => registeredMethods.add(data);
export const testVLAN = (data) => registeredMethods.add(data);
