import { registerdMethods } from "../../../utils/methods";


const tftpFields = {
    writable:{
        ipAddress: 'ip-address',
        reqFilename: 'req-filename',
        realFilename: 'real-filename',
        allow: 'allow',
        readOnly: 'read-only',
        allowRollover: 'allow-rollover',
        allowOverwrite: 'allow-overwrite',
        readingWindowSize: 'reading-window-size',
        disabled: 'disabled',
        comment: 'comment',
    },
    readable:{
        hits: 'hits'
    }
   
}

const method = registerdMethods('/ip tftp',{
    writableFields: tftpFields.writable,
    readableFields: tftpFields.readable,
})

//nanti ada method export

class TFTP{
    add(data){return method.add(data)}
    set(data){return method.set(data)}
    remove(data){return method.remove(data)}
    enable(data){return method.enable(data)}
    disable(data){return method.disable(data)}
    print(data){return method.print(data)}
  
}

export default new TFTP()