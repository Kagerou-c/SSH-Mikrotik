import { registerdMethods } from "../../../utils/methods";

const upnpFields = {
    writable:{
        enabled: 'enabled',
        allowDisableExternalInterface: 'allow-disable-external-interface',
        showDummyRule: 'show-dummy-rule', 
    },
    readable:{}
}

const method = registerdMethods('/ip upnp', {
    writableFields: upnpFields.writable,
    readableFields: upnpFields.readable,
})

class UPNP {
    set(data){return method.set(data)}
    print(data){return method.set(data)}
}

export default new UPNP()