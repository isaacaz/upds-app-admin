import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAnnouncementsTotal } from "../hooks/use-announcement-metrics ";
import { SquareGanttChart } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const TotaAnnouncements = () => {
  const announcementsQuery = useAnnouncementsTotal();
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Comunicados</CardTitle>
        <SquareGanttChart />
      </CardHeader>
      <CardContent>
        {announcementsQuery.isLoading ? (
          <Skeleton className="h-8 w-8" />
        ) : (
          <div className="text-2xl font-bold">{announcementsQuery.data}</div>
        )}

        {/*      <p className="text-xs text-muted-foreground">
          +50% desde el ultimo mes
        </p> */}
      </CardContent>
    </Card>
  );
};

export { TotaAnnouncements };
