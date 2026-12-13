import { registerdMethods } from "../../../../utils/methods";

const tftpSettingsFields = {
    writable:{
        maxBlockSize: 'max-block-size',
        vrf: 'vrf'
    },
    readable:{}
}

const method = registerdMethods('/ip tftp settings',{
    writableFields: tftpSettingsFields.writable,
    readableFields: tftpSettingsFields.readable
})

//nanti akan ada method export

class TFTPSettings {
    set(data){return method.set(data)}
    print(data){return method.print(data)}
}

export default new TFTPSettings()