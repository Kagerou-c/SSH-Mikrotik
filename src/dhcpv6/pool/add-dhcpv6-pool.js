import { registerdMethods } from '../../utils/methods.js';

const dhcpv6PoolFields = {
    writable: {
        name: 'name',
        prefix: 'prefix',
        prefixLength: 'prefix-length',
        fromPool: 'from-pool',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        dynamic: 'dynamic',
        expireTime: 'expire-time',
    },
};

const registeredMethods = registerdMethods('/ipv6 pool', {
    writableFields: dhcpv6PoolFields.writable,
    readableFields: dhcpv6PoolFields.readable,
});

class Dhcpv6Pool {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new Dhcpv6Pool();

// Backward compat
export const addDHCPV6Pool = (data) => registeredMethods.add(data);
export const testDHCPV6Pool = (data) => registeredMethods.add(data);
