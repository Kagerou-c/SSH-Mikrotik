import { registerdMethods } from '../../../utils/methods.js';

const queueInterfaceFields = {
    // Writable properties — used by set
    writable: {
        queue: 'queue',
    },
    // Read-only / selector properties — used by find/where
    readable: {
        interface: 'interface',
        activeQueue: 'active-queue',
    },
};

const registeredMethods = registerdMethods('/queue interface', {
    writableFields: queueInterfaceFields.writable,
    readableFields: queueInterfaceFields.readable,
});

class QueueInterface {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new QueueInterface();

export const testQueueInterface = (d) => {
    const query = registeredMethods[d.type];
    if (!query) throw new Error('invalid data');
    return query(d);
};
