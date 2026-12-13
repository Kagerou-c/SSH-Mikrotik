import { buildQuery } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const smbFields = {
    writable: {
        enabled: 'enabled',
        domain: 'domain',
        comment: 'comment',
        interfaces: 'interfaces',
        allowGuests: 'allow-guests',
    },
    readable: {
        status: 'status',
    },
};

const registeredMethods = {
    set: (data = {}) => {
        const result = checkValidData(data, smbFields.writable);
        return {
            command: buildQuery('/ip smb set', result.validData),
            error: result.fieldsError,
        };
    },
    print: ({ where = {}, detail = true } = {}) => {
        const result = checkValidData(where, { ...smbFields.writable, ...smbFields.readable });
        return {
            command: buildQuery('/ip smb print', result.validData, true, { detail }),
            error: result.fieldsError,
        };
    },
};

class Smb {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// SMB global settings follow RouterOS /ip/smb CLI (allow-guests is legacy pre-v7.14).
export default new Smb();
