import { buildQuery } from '../../../../utils/buildQuery.js';
import { checkValidData } from '../../../../utils/check-valid-data.js';

const webserverFields = {
    writable: {
        indexPlain: 'index-plain',
        indexSecure: 'index-secure',
        webfigPlain: 'webfig-plain',
        webfigSecure: 'webfig-secure',
        graphsPlain: 'graphs-plain',
        graphsSecure: 'graphs-secure',
        restPlain: 'rest-plain',
        restSecure: 'rest-secure',
        crlPlain: 'crl-plain',
        crlSecure: 'crl-secure',
        scepPlain: 'scep-plain',
        scepSecure: 'scep-secure',
        acmePlain: 'acme-plain',
        acmeSecure: 'acme-secure',
    },
    readable: {},
};

const registeredMethods = {
    set: (data = {}) => {
        const result = checkValidData(data, webserverFields.writable);
        return {
            command: buildQuery('/ip service webserver set', result.validData),
            error: result.fieldsError,
        };
    },
    print: ({ where = {}, detail = true } = {}) => {
        const result = checkValidData(where, webserverFields.writable);
        return {
            command: buildQuery('/ip service webserver print', result.validData, true, { detail }),
            error: result.fieldsError,
        };
    },
};

class ServiceWebserver {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Granular HTTP (-plain) and HTTPS (-secure) web server settings follow RouterOS /ip/service/webserver.
export default new ServiceWebserver();
