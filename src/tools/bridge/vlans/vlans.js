import { registerdMethods } from '../../../utils/methods.js';

const bridgeVlanFields = {
    writable: {
        bridge: 'bridge',
        vlanIds: 'vlan-ids',
        tagged: 'tagged',
        untagged: 'untagged',
        mvrpForbidden: 'mvrp-forbidden',
        disabled: 'disabled',
    },
    readable: {
        managed: 'managed',
        currentTagged: 'current-tagged',
        currentUntagged: 'current-untagged',
        dynamic: 'dynamic',
    },
};

const registeredMethods = registerdMethods('/interface bridge vlan', {
    writableFields: bridgeVlanFields.writable,
    readableFields: bridgeVlanFields.readable,
});

class BridgeVlans {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new BridgeVlans();

// Backward compat
export const addBridgeVlans = (data) => registeredMethods.add(data);
export const testBridgeVlans = (data) => registeredMethods.add(data);
