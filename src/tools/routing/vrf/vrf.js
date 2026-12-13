import { buildQuery, buildQueryFind, buildQueryWhere } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const v6Fields = {
    routingMark: 'routing-mark',
    interfaces: 'interfaces',
    disabled: 'disabled',
    comment: 'comment',
};
const v7Fields = {
    name: 'name',
    interfaces: 'interfaces',
    disabled: 'disabled',
    comment: 'comment',
};

const isLegacy = (version, data = {}) => Number(version ?? (data.routingMark !== undefined ? 6 : 7)) < 7;
const vrfMenu = (legacy) => legacy ? '/ip route vrf' : '/ip vrf';

const registeredMethods = {
    add: ({ version, ...data } = {}) => {
        const legacy = isLegacy(version, data);
        const result = checkValidData(data, legacy ? v6Fields : v7Fields);
        return { command: buildQuery(`${vrfMenu(legacy)} add`, result.validData), error: result.fieldsError };
    },
    set: ({ currentData, newData, version } = {}) => {
        const legacy = isLegacy(version, currentData);
        const fields = legacy ? v6Fields : v7Fields;
        const currentResult = checkValidData(currentData, fields);
        const newResult = checkValidData(newData, fields);
        return {
            command: buildQueryFind(`${vrfMenu(legacy)} set`, currentResult.validData, newResult.validData),
            error: [currentResult.fieldsError, newResult.fieldsError].filter(Boolean),
        };
    },
    remove: ({ version, ...data } = {}) => {
        const legacy = isLegacy(version, data);
        const result = checkValidData(data, legacy ? v6Fields : v7Fields);
        return { command: buildQueryFind(`${vrfMenu(legacy)} remove`, result.validData), error: result.fieldsError };
    },
    enable: ({ version, ...data } = {}) => {
        const legacy = isLegacy(version, data);
        const result = checkValidData(data, legacy ? v6Fields : v7Fields);
        return { command: buildQueryFind(`${vrfMenu(legacy)} enable`, result.validData), error: result.fieldsError };
    },
    disable: ({ version, ...data } = {}) => {
        const legacy = isLegacy(version, data);
        const result = checkValidData(data, legacy ? v6Fields : v7Fields);
        return { command: buildQueryFind(`${vrfMenu(legacy)} disable`, result.validData), error: result.fieldsError };
    },
    print: ({ where = {}, detail, version } = {}) => {
        const legacy = isLegacy(version, where);
        const result = checkValidData(where, legacy ? v6Fields : v7Fields);
        return { command: buildQueryWhere(`${vrfMenu(legacy)} print`, result.validData, detail), error: result.fieldsError };
    },
};

class RouteVrf {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// RouterOS v6 uses routing-mark in /ip route vrf. RouterOS v7 uses name in /ip vrf.
export default new RouteVrf();
