import { registerdMethods } from '../../../../utils/methods.js';

const mediaSettingsFields = {
    writable: {
        thumbnails: 'thumbnails',
    },
    readable: {},
};

const registeredMethods = registerdMethods('/ip media settings', {
    writableFields: mediaSettingsFields.writable,
    readableFields: mediaSettingsFields.readable,
});

class MediaSettings {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

// Shared DLNA settings follow the RouterOS 7.26 /ip/media/settings CLI reference.
export default new MediaSettings();
