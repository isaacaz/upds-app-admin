import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChatBubbleIcon } from "@radix-ui/react-icons";
import { useFaqsTotal } from "../hooks/use-faq-metrics";
import { CircleHelp } from "lucide-react";

const TotalFaqs = () => {
  const chatsQuery = useFaqsTotal();
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          Preguntas Frecuentes
        </CardTitle>
        <CircleHelp />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{chatsQuery.data}</div>
        {/*    <p className="text-xs text-muted-foreground">
          +50% desde el ultimo mes
        </p> */}
      </CardContent>
    </Card>
  );
};

export { TotalFaqs };
