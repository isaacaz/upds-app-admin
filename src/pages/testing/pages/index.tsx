import { Can } from "@/modules/ability/can";
import { useAbility } from "@/modules/ability/use-ability";

const TestingPage = () => {
  const ability = useAbility();

  return (
    <div>
      <pre>{JSON.stringify(ability, null, 1)}</pre>

      <Can I={"CREAR"} a={"COMUNICADOS"}>
        <div>Permiso concedido a CREAR comunicados</div>
      </Can>
    </div>
  );
};
export default TestingPage;
