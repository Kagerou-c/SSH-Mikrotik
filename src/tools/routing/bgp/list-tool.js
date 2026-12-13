import { buildQuery, buildQueryFind, buildQueryWhere } from '../../../utils/buildQuery.js';
import { checkValidData } from '../../../utils/check-valid-data.js';

export function createBGPListMethods(menu, {writableProperties, readableProperties}) {
    const writableFields = writableProperties;
    const readableFields = readableProperties;
    const findFields = { ...writableFields, ...readableFields };

    return {
        add: (data) => {
            const result = checkValidData(data, writableFields);
            return { command: buildQuery(`${menu} add`, result.validData), error: result.fieldsError };
        },
        set: ({ currentData, newData } = {}) => {
            const currentResult = checkValidData(currentData, findFields);
            const newResult = checkValidData(newData, writableFields);
            return {
                command: buildQueryFind(`${menu} set`, currentResult.validData, newResult.validData),
                error: [currentResult.fieldsError, newResult.fieldsError].filter(Boolean),
            };
        },
        remove: (data) => {
            const result = checkValidData(data, findFields);
            return { command: buildQueryFind(`${menu} remove`, result.validData), error: result.fieldsError };
        },
        enable: (data) => {
            const result = checkValidData(data, findFields);
            return { command: buildQueryFind(`${menu} enable`, result.validData), error: result.fieldsError };
        },
        disable: (data) => {
            const result = checkValidData(data, findFields);
            return { command: buildQueryFind(`${menu} disable`, result.validData), error: result.fieldsError };
        },
        print: ({ where = {}, detail } = {}) => {
            const result = checkValidData(where, findFields);
            return { command: buildQueryWhere(`${menu} print`, result.validData, detail), error: result.fieldsError };
        },
    };
}

export function createBGPReadMethods(menu, readableProperties) {
    const readableFields = readableProperties
    return {
        print: ({ where = {}, detail } = {}) => {
            const result = checkValidData(where, readableFields);
            return { command: buildQueryWhere(`${menu} print`, result.validData, detail), error: result.fieldsError };
        },
    };
}

export const bgpSharedProperties = [
    'as', 'nexthop-choice', 'multihop', 'hold-time', 'keepalive-time', 'afi',
    'cisco-vpls-nlri-len-fmt', 'use-bfd', 'save-to',
    'output.remove-private-as', 'output.as-override', 'output.add-path', 'output.affinity',
    'output.redistribute', 'output.filter-select', 'output.filter-chain', 'output.network',
    'output.network-blackhole', 'output.default-originate', 'output.default-prepend',
    'output.no-client-to-client-reflection', 'output.no-early-cut', 'output.keep-sent-attributes',
    'input.add-path', 'input.attr-error-handling', 'input.affinity', 'input.filter',
    'input.filter-nlri', 'input.allow-as', 'input.accept-nlri', 'input.filter-communities',
    'input.filter-ext-communities', 'input.filter-large-communities', 'input.accept-communities',
    'input.accept-ext-communities', 'input.accept-large-communities', 'input.filter-unknown',
    'input.limit-process-routes-ipv4', 'input.limit-process-routes-ipv6',
];

export const bgpCommonFlags = ['disabled', 'comment'];
