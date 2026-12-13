import { registerdMethods } from "../../../utils/methods";

const reverseProxyField = {
    writable: {
        sni: 'sni',
        ipAddress: 'ip-address',
        port: 'port',
        certificate: 'certificate',
        vrf: 'vrf',
        disabled: 'disabled'
    },
    readable: {
        dynamic: 'dynamic',
    },

}

const method = registerdMethods('/ip reverse-proxy', {
    writableFields: reverseProxyField.writable,
    readableFields: reverseProxyField.readable
})

class ReverseProxy{
    add(data){return method.add(data)}
    remove(data){return method.remove(data)}
    set(data){return method.set(data)}
    disable(data){return method.disable(data)}
    enable(data){return method.enable(data)}
    print(data){return method.print(data)}
}

export default new ReverseProxy();