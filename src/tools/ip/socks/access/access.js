import { registerdMethods } from "../../../../utils/methods";

const SocksAccessFields = {
    writable: {
        srcAddress: 'src-address',
        srcPort: 'src-port',
        dstAddress: 'dst-address',
        dstPort: 'dst-port',
        action: 'action',
        disabled: 'disabled',
        comment: 'comment'
    },
    readable: {}
}

const method = registerdMethods('/ip socks access', {
    writableFields: SocksAccessFields.writable,
    readableFields: SocksAccessFields.readable
})

//nanti ada tambahan method move

class SocksAccess{
    add(data){return method.add(data)}
    set(data){return method.set(data)}
    remove(data){return method.remove(data)}
    enable(data){return method.enable(data)}
    disable(data){return method.disable(data)}
    print(data){return method.print(data)}
}

export default new SocksAccess()