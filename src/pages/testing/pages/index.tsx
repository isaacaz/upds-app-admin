import { Button } from "@/components/ui/button";

import permissionsModuleService from "@/modules/permission-modules/services/permissions-module-service";
import { modulesMock } from "../../../../test-data/modules-mock";
import permissionsService from "../../../modules/permissions/services/permissions-service";
import { permissionsMock } from "../../../../test-data/permissions-mock";
import { rolesMock } from "../../../../test-data/roles-mock";
import roleService from "@/modules/roles/services/role-service";
import { addDoc, collection } from "firebase/firestore";
import { FirebaseDB } from "@/firebase";

const TestingPage = () => {
  /*   const ability = useAbility(); */

  /*   const permissionsQuery = usePermissions();
  const permissions = permissionsQuery.data;
  console.log("🚀 ~ TestingPage ~ permissions:", permissions);

  const permissionModules = usePermissionsModule();
  const permissionModule = permissionModules.data;
  console.log("🚀 ~ TestingPage ~ permissionModule:", permissionModule);

  const rolesQuery = useRoles();
  const roles = rolesQuery.data;
  console.log("🚀 ~ TestingPage ~ roles:", roles); */

  return (
    <div>
      <Button
        onClick={async () => {
          await addDoc(collection(FirebaseDB, "TEST"), {
            xd: Math.random(),
          });
        }}
      >
        ENVIAR NOTIFICAIONES
      </Button>
      {/*       <pre>{JSON.stringify(ability, null, 1)}</pre>
       */}
      {/*       CANTIDAD {permissionsMock.length}
      <Button
        onClick={() => {
          permissionsMock.forEach((module) => {
            permissionsService.insertWithId(module);
          });
        }}
      >
        INSERRTAR DOC TEST
      </Button> */}
    </div>
  );
};
export default TestingPage;
