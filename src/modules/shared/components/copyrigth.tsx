import { cn } from "@/lib/utils";
import { HtmlHTMLAttributes } from "react";

type Props = HtmlHTMLAttributes<HTMLSpanElement>;

const Copyrigth: React.FC<Props> = ({ className, ...props }) => {
  return (
    <span className={cn([className])} {...props}>
      Upds App v2.0 © {new Date().getFullYear()} . Todos los derechos
      reservados. Desarrollado por{" "}
      <a href="mailto:danteariastarifa@gmail.com">Dante Emanuel Arias Tarifa</a>
    </span>
  );
};
export default Copyrigth;
