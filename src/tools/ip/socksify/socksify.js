import { registerdMethods } from "../../../utils/methods";

const socksifyFields= {
     writable: {
        name:'name',
        connectionTimeout:'connection-timeout',
        port:'port',
        socks5Server: 'socks5-server',
        socks5Port:'socks5-port',
        socks5User: 'socks5-user',
        socks5Password: 'socks5-password',
        disabled:'disabled'
     },
     readable:{}
}

const methods= registerdMethods('/ip socksify', {
    writableFields: socksifyFields.writable,
    readableFields: socksifyFields.readable
})

class Socksify{
    add(data){return methods.add(data)}
    set(data){return methods.set(data)}
    remove(data){return methods.remove(data)}
    enable(data){return methods.enable(data)}
    disable(data){return methods.disable(data)}
    print(data){return methods.print(data)}
}

export default new Socksify();