import { registerdMethods } from "../../../utils/methods";

const socksFields = {
    writable:{
        enabled: 'enabled',
        port: 'port',
        connectionIdleTimeout: 'connection-idle-timeout',
        maxConnections: 'max-connections',
        vrf: 'vrf',
        version: 'version',
        authMethod: 'auth-method'
    },
    readable:{}
}

const method = registerdMethods('/ip socks', {
    writableFields: socksFields.writable,
    readableFields: socksFields.readable,
})

class Socks{
    set(data){return method.set(data)}
    print(data){return method.print(data)}
}

export default new Socks()