import { buildQuery, buildQueryFind, buildQueryWhere } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

const writableFields = {
    srcAddress: 'src-address',
    dstAddress: 'dst-address',
    routingMark: 'routing-mark',
    interface: 'interface',
    action: 'action',
    table: 'table',
    minPrefix: 'min-prefix',
    chain: 'chain',
    disabled: 'disabled',
    comment: 'comment',
};
const readableFields = { ...writableFields, inactive: 'inactive' };

const ruleMenu = (version) => Number(version) >= 7 ? '/routing rule' : '/ip route rule';

const registeredMethods = {
    add: ({ version = 7, ...data } = {}) => {
        const result = checkValidData(data, writableFields);
        return { command: buildQuery(`${ruleMenu(version)} add`, result.validData), error: result.fieldsError };
    },
    set: ({ currentData, newData, version } = {}) => {
        const selectedVersion = version ?? (currentData?.routingMark !== undefined ? 6 : 7);
        const currentResult = checkValidData(currentData, readableFields);
        const newResult = checkValidData(newData, writableFields);
        return {
            command: buildQueryFind(`${ruleMenu(selectedVersion)} set`, currentResult.validData, newResult.validData),
            error: [currentResult.fieldsError, newResult.fieldsError].filter(Boolean),
        };
    },
    remove: ({ version = 7, ...data } = {}) => {
        const result = checkValidData(data, readableFields);
        return { command: buildQueryFind(`${ruleMenu(version)} remove`, result.validData), error: result.fieldsError };
    },
    enable: ({ version = 7, ...data } = {}) => {
        const result = checkValidData(data, readableFields);
        return { command: buildQueryFind(`${ruleMenu(version)} enable`, result.validData), error: result.fieldsError };
    },
    disable: ({ version = 7, ...data } = {}) => {
        const result = checkValidData(data, readableFields);
        return { command: buildQueryFind(`${ruleMenu(version)} disable`, result.validData), error: result.fieldsError };
    },
    print: ({ where = {}, detail, version = 7 } = {}) => {
        const result = checkValidData(where, readableFields);
        return { command: buildQueryWhere(`${ruleMenu(version)} print`, result.validData, detail), error: result.fieldsError };
    },
};

class RouteRule {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// RouterOS v6 uses /ip route rule; RouterOS v7 moved the menu to /routing rule.
export default new RouteRule();
