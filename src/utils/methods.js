import { buildQuery, buildQueryFind } from "./buildQuery.js";
import { checkValidData } from "./check-valid-data.js";

export const registerdMethods = (commandMenu, { writableFields = {}, readableFields = {} } = {}) => {
    const findFields = { ...writableFields, ...readableFields };

    return {
        add(data) {
            const resultFields = checkValidData(data, writableFields);
            return {
                command: buildQuery(`${commandMenu} add`, resultFields.validData),
                error: resultFields.fieldsError,
            };
        },

        set({ currentData = {}, newData = {} } = {}) {
            const currentResult = checkValidData(currentData, findFields);
            const newResult = checkValidData(newData, writableFields);
            return {
                command: buildQueryFind(`${commandMenu} set`, currentResult.validData, newResult.validData),
                error: [currentResult.fieldsError, newResult.fieldsError].filter(Boolean),
            };
        },

        remove(data) {
            const resultFields = checkValidData(data, findFields);
            return {
                command: buildQueryFind(`${commandMenu} remove`, resultFields.validData),
                error: resultFields.fieldsError,
            };
        },

        enable(data) {
            const resultFields = checkValidData(data, findFields);
            return {
                command: buildQueryFind(`${commandMenu} enable`, resultFields.validData),
                error: resultFields.fieldsError,
            };
        },

        disable(data) {
            const resultFields = checkValidData(data, findFields);
            return {
                command: buildQueryFind(`${commandMenu} disable`, resultFields.validData),
                error: resultFields.fieldsError,
            };
        },

        print({ where = {}, detail = true } = {}) {
            const resultFields = checkValidData(where, findFields);
            return {
                command: buildQuery(`${commandMenu} print`, resultFields.validData, true, { detail }),
                error: resultFields.fieldsError,
            };
        },

        monitor({ where = {}, once = false } = {}) {
            const resultFields = checkValidData(where, findFields);
            const findPart = Object.keys(resultFields.validData).length > 0
                ? buildQueryFind(`${commandMenu} monitor`, resultFields.validData)
                : `${commandMenu} monitor [find]`;
            return {
                command: `${findPart}${once ? ' once' : ''}`,
                error: resultFields.fieldsError,
            };
        },
    };
}

