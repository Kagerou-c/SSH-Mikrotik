import { registerdMethods } from "../../../../utils/methods";

const UPNPInterfacesfields = {
    writable: {

    },
    readable: {
        
    }
}

const method = registerdMethods('/ip upnp interfaces',{
    writableFields: UPNPInterfacesfields.writable,
    readableFields: UPNPInterfacesfields.readable,
})

class UPNPInterfaces {
   add(data){
    return method.add(data)
   }
   set(data){
    return method.set(data)
   }
   disable(data){
    return method.disable(data)
   }
   enable(data){
    return method.enable(data)
   }
   remove(data){
    return method.remove(data)
   }
   print(data){
    return method.print(data)
   }
   
}

export default new UPNPInterfaces()