import { registerdMethods } from "../../../../utils/methods";

const socksConnectionFields = {
    writable: {
        srcAddress: 'src-address',
        dstAddress: 'dst-address',
        type: 'type',
        tx: 'tx',
        rx: 'rx'
    },
    readable: {
        user: 'user'
    }
}

const method = registerdMethods('/ip socks connection', {
    writableFields: socksConnectionFields.writable,
    readableFields: socksConnectionFields.readable
})

class SocksConnection {
    print(data){return method.print(data)}
}

export default new SocksConnection()