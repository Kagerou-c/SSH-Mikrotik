import { registerdMethods } from "../../../../utils/methods";

const SSHKnownHostFields = {
    writable: {
        host: 'host',
        key:'key'
    },
    readable: {
        keyType: 'key-type',
        host: 'host',
        fingerprint: 'fingerprint'
    }
}

const method = registerdMethods('/ip ssh known-hosts',{
    writable: SSHKnownHostFields.writable,
    readable: SSHKnownHostFields.readable
})

//export method menyusul

class SSHKnownHost {
    add(data) {
        return method.add(data)
    }
    remove(data) {
        return method.remove(data)
    }
    print(data) {
        return method.print(data)
    }
}

export default new SSHKnownHost()