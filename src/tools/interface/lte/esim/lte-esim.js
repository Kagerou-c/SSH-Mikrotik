import { registerdMethods } from "../../../../utils/methods.js";
import { buildQuery } from "../../../../utils/buildQuery.js";
import { checkValidData } from "../../../../utils/check-valid-data.js";

const esimProfileFields = {
    readable: {
        active: 'active',
        iccid: 'iccid',
        interface: 'interface',
        name: 'name',
        nickname: 'nickname',
        spn: 'spn',
    },
};

const base = registerdMethods('/interface lte esim', {
    readableFields: esimProfileFields.readable,
});

const registeredMethods = {
    ...base,

    activate: ({ number } = {}) => {
        const result = checkValidData({ number }, { number: 'number' });
        return {
            command: buildQuery('/interface lte esim activate', result.validData),
            error: result.fieldsError,
        };
    },

    deactivate: ({ number } = {}) => {
        const result = checkValidData({ number }, { number: 'number' });
        return {
            command: buildQuery('/interface lte esim deactivate', result.validData),
            error: result.fieldsError,
        };
    },

    delete: ({ number, forceDelete } = {}) => {
        const result = checkValidData({ number, forceDelete }, {
            number: 'number',
            forceDelete: 'force-delete',
        });
        return {
            command: buildQuery('/interface lte esim delete', result.validData),
            error: result.fieldsError,
        };
    },

    provision: (data = {}) => {
        const fields = {
            activate: 'activate',
            activationCode: 'activation-code',
            confirmationCode: 'confirmation-code',
            forceConfirmation: 'force-confirmation',
            interface: 'interface',
            matchingId: 'matching-id',
            smDpPlus: 'sm-dp-plus',
            smDpPlusOid: 'sm-dp-plus-oid',
        };
        const result = checkValidData(data, fields);
        if (result.validData['activation-code']) {
            result.validData['activation-code'] = `"${String(result.validData['activation-code']).replaceAll('\\', '\\\\').replaceAll('"', '\\"')}"`;
        }
        return {
            command: buildQuery('/interface lte esim provision', result.validData),
            error: result.fieldsError,
        };
    },

    esimId: ({ interface: interfaceName } = {}) => {
        const result = checkValidData({ interface: interfaceName }, { interface: 'interface' });
        return {
            command: buildQuery('/interface lte esim esim-id', result.validData),
            error: result.fieldsError,
        };
    },

    setNickname: ({ number, nickname } = {}) => {
        const result = checkValidData({ number, nickname }, {
            number: 'number',
            nickname: 'nickname',
        });
        return {
            command: buildQuery('/interface lte esim set-nickname', result.validData),
            error: result.fieldsError,
        };
    },

    refreshProfileList: ({ interface: interfaceName } = {}) => {
        const result = checkValidData({ interface: interfaceName }, { interface: 'interface' });
        return {
            command: buildQuery('/interface lte esim refresh-profile-list', result.validData),
            error: result.fieldsError,
        };
    },

    sendNotifications: ({ interface: interfaceName } = {}) => {
        const result = checkValidData({ interface: interfaceName }, { interface: 'interface' });
        return {
            command: buildQuery('/interface lte esim send-notifications', result.validData),
            error: result.fieldsError,
        };
    },
};

class LTEeSIM {
    print(data = {}) { return registeredMethods.print(data); }
    activate(data) { return registeredMethods.activate(data); }
    deactivate(data) { return registeredMethods.deactivate(data); }
    delete(data) { return registeredMethods.delete(data); }
    provision(data) { return registeredMethods.provision(data); }
    esimId(data) { return registeredMethods.esimId(data); }
    setNickname(data) { return registeredMethods.setNickname(data); }
    refreshProfileList(data) { return registeredMethods.refreshProfileList(data); }
    sendNotifications(data) { return registeredMethods.sendNotifications(data); }
}

export default new LTEeSIM();
