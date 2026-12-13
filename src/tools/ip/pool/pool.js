import { registerdMethods } from '../../../utils/methods.js';

const poolFields = {
    writable: {
        name: 'name',
        ranges: 'ranges',
        nextPool: 'next-pool',
        comment: 'comment',
    },
    readable: {
        total: 'total',
        used: 'used',
        available: 'available',
    },
};

const registeredMethods = registerdMethods('/ip pool', {
    writableFields: poolFields.writable,
    readableFields: poolFields.readable,
});

class IpPool {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new IpPool();

// Backward compat
export const addPool = (data) => registeredMethods.add(data);
export const testPool = (data) => registeredMethods.add(data);
