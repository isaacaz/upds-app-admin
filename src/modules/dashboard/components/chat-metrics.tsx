import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChatBubbleIcon } from "@radix-ui/react-icons";
import {
  useChatsPending,
  useChatsResponseTimeAvg,
  useChatsTotal,
} from "../hooks/use-chat-metrics";
import { CircleHelp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import CardError from "@/modules/shared/components/card-error";

const TotalChats = () => {
  const chatsQuery = useChatsTotal();
  if (chatsQuery.isError) return <CardError />;
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Chats totales</CardTitle>
        <ChatBubbleIcon />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{chatsQuery.data}</div>
        {/*  <p className="text-xs text-muted-foreground">
          +50% desde el ultimo mes
        </p> */}
      </CardContent>
    </Card>
  );
};

const PendingChats = () => {
  const chatsQuery = useChatsPending();

  if (chatsQuery.isError) return <CardError />;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Chats Pendientes</CardTitle>
        <CircleHelp />
      </CardHeader>
      <CardContent>
        {chatsQuery.isLoading ? (
          <Skeleton className="h-8 w-8" />
        ) : (
          <div className="text-2xl font-bold">{chatsQuery.data}</div>
        )}
      </CardContent>
    </Card>
  );
};

const ResponseTimeAvg = () => {
  const chatsQuery = useChatsResponseTimeAvg();

  const formatTiempoPromedio = (tiempoPromedio: number) => {
    if (tiempoPromedio < 1000) {
      return tiempoPromedio + " milisegundos";
    } else if (tiempoPromedio < 60000) {
      return Math.floor(tiempoPromedio / 1000) + " segundos";
    } else if (tiempoPromedio < 3600000) {
      return Math.floor(tiempoPromedio / 60000) + " minutos";
    } else if (tiempoPromedio < 86400000) {
      return Math.floor(tiempoPromedio / 3600000) + " horas";
    } else if (tiempoPromedio < 604800000) {
      return Math.floor(tiempoPromedio / 86400000) + " días";
    } else if (tiempoPromedio < 2628000000) {
      return Math.floor(tiempoPromedio / 604800000) + " semanas";
    } else {
      return Math.floor(tiempoPromedio / 2628000000) + " meses";
    }
  };

  if (chatsQuery.isError) return <CardError />;
  if (!chatsQuery.data) return <div>No hay datos</div>;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          Promedio de Tiempo de Respuesta
        </CardTitle>
        <ChatBubbleIcon />
      </CardHeader>
      <CardContent>
        {!chatsQuery.isLoading ? (
          <Skeleton className="h-4 w-[250px]" />
        ) : (
          <div className="text-2xl font-bold">
            {formatTiempoPromedio(chatsQuery.data.tiempoPromedio)}
          </div>
        )}

        <p className="text-xs text-muted-foreground">
          +50% desde el ultimo mes
        </p>
      </CardContent>
    </Card>
  );
};

export { TotalChats, PendingChats, ResponseTimeAvg };
