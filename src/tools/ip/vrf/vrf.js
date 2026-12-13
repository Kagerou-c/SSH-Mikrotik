import { registerdMethods } from "../../../utils/methods";

const vrfFields = {
    writable: {
        name: 'name',
        interfaces: 'interfaces',
        comment: 'comment',
        disabled: 'disabled',
    },
    readable: {
        dynamic: 'dynamic',
    }
}

const methods = registerdMethods('/ip vrf', {
    writableFields: vrfFields.writable,
    readonlyFields: vrfFields.readable,
})
// di vrf juga terdapat move dan export

class VRF {
    add(data){return methods.add(data)}
    set(data){return methods.set(data)}
    enable(data){return methods.enable(data)}
    disable(data){return methods.disable(data)}
    remove(data){return methods.remove(data)}
    print(data){return methods.print(data)}
}

export default new VRF;