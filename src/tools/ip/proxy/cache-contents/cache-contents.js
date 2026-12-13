import { registerdMethods } from '../../../../utils/methods.js';

const cacheContentsFields = {
    readable: {
        uri: 'uri',
        fileSize: 'file-size',
        lastModified: 'last-modified',
        lastAccessed: 'last-accessed',
        lastModifiedTime: 'last-modified-time',
        lastAccessedTime: 'last-accessed-time',
    },
};

const registeredMethods = registerdMethods('/ip proxy cache-contents', {
    readableFields: cacheContentsFields.readable,
});

class ProxyCacheContents {
    print(data = {}) { return registeredMethods.print(data); }
    remove(data) { return registeredMethods.remove(data); }
}

export default new ProxyCacheContents();
