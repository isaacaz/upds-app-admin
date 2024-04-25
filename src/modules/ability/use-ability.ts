import { useContext } from "react";
import { AbilityContext } from "./ability-context";
import { useAbility as useAbilityCasl } from "@casl/react";

export const useAbility = () => {
  if (!AbilityContext) {
    throw new Error("You should useAbility only inside AbilityProvider");
  }

  const ability = useAbilityCasl(AbilityContext);
  return ability;
};
