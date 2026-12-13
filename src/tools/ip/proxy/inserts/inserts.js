import { registerdMethods } from '../../../../utils/methods.js';

const insertFields = {
    readable: {
        successes: 'successes',
        denied: 'denied',
        errors: 'errors',
        noMemory: 'no-memory',
        tooLarge: 'too-large',
    },
};

const registeredMethods = registerdMethods('/ip proxy inserts', {
    readableFields: insertFields.readable,
});

class ProxyInserts {
    print(data = {}) { return registeredMethods.print(data); }
}

export default new ProxyInserts();
