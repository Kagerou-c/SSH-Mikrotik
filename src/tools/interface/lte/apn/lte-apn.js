import { buildQuery, buildQueryFind } from "../../../../utils/buildQuery.js";
import { checkValidData } from "../../../../utils/check-valid-data.js";
const lteApnFields = {
    writable: {
        addDefaultRoute: 'add-default-route',
        apn: 'apn',
        authentication: 'authentication',
        defaultRouteDistance: 'default-route-distance',
        ipType: 'ip-type',
        ipv6Interface: 'ipv6-interface',
        name: 'name',
        password: 'password',
        passthroughInterface: 'passthrough-interface',
        passthroughMac: 'passthrough-mac',
        passthroughSubnetSize: 'passthrough-subnet-size',
        useNetworkApn: 'use-network-apn',
        usePeerDns: 'use-peer-dns',
        user: 'user',
    },
    readable: {
        default: 'default',
    },
};

const setFields = lteApnFields.writable;
const findFields = { ...lteApnFields.writable, ...lteApnFields.readable };
const whereFields = { ...lteApnFields.writable, ...lteApnFields.readable };

const registeredMethods = {
    add: (data) => {
        const result = checkValidData(data, lteApnFields.writable);
        return { command: buildQuery('/interface lte apn add', result.validData), error: result.fieldsError };
    },
    set: ({ currentData, newData }) => {
        const currentResult = checkValidData(currentData, findFields);
        const newResult = checkValidData(newData, setFields);
        return {
            command: buildQueryFind('/interface lte apn set', currentResult.validData, newResult.validData),
            error: [currentResult.fieldsError, newResult.fieldsError].filter(Boolean),
        };
    },
    remove: (data) => {
        const result = checkValidData(data, findFields);
        return { command: buildQueryFind('/interface lte apn remove', result.validData), error: result.fieldsError };
    },
    print: ({ where = {}, detail } = {}) => {
        const result = checkValidData(where, whereFields);
        return { command: buildQuery('/interface lte apn print', result.validData, true, { detail }), error: result.fieldsError };
    },
};

class LTEApn {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new LTEApn();
