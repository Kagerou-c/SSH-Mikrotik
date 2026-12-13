import { buildQuery } from "../../../../utils/buildQuery";
import { checkValidData } from "../../../../utils/check-valid-data";

class SSHRegenerateHostKey {
    run(data){
        const fieldsData= checkValidData(data, {type:'type'})
        return {
            command: buildQuery('/ip ssh regenerate-host-key', fieldsData.validData),
            error: fieldsData.fieldsError
        }
    }
}

export default new SSHRegenerateHostKey();