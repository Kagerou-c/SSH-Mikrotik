import { registerdMethods } from "../../../../utils/methods";

const socksUserFields = {
    writable:{
        name: 'name',
        password: 'password',
        onlyOne: 'only-one',
        rateLimit: 'rate-limit',
        disabled: 'disabled',
        
    },
    readable:{}
}

const method = registerdMethods('/ip socks users',{
    writableFields: socksUserFields.writable,
    readableFields: socksUserFields.readable
})

class SocksUser{
    add(data){return method.add(data)}
    set(data){return method.set(data)}
    remove(data){return method.remove(data)}
    enable(data){return method.enable(data)}
    disable(data){return method.disable(data)}
    print(data){return method.print(data)}
}

export default new SocksUser()