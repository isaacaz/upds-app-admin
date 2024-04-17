import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChatActivityChart } from "./chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useMemo, useState } from "react";

export const ChatActivity = () => {
  const [selectedYear, setselectedYear] = useState(
    new Date().getFullYear().toString()
  );

  const generateYears = () => {
    const currentYear = new Date(+selectedYear, 0, 1).getFullYear();

    const years = [];
    for (let i = 0; i < 2; i++) {
      years.push(currentYear - i);
    }
    return years;
  };

  const years = useMemo(() => generateYears(), []);
  console.log("🚀 ~ ChatActivity ~ selectedYear:", {
    selectedYear,
    xd: new Date(+selectedYear, 0, 1),
  });

  return (
    <>
      <Card className="col-span-3">
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle className="flex-1">Actividad de Mensajeria</CardTitle>

          <Select value={selectedYear} onValueChange={setselectedYear}>
            <SelectTrigger className="max-w-[8rem]">
              <SelectValue placeholder="Año" />
            </SelectTrigger>
            <SelectContent>
              {years.map((year) => (
                <SelectItem key={year} value={year + ""}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent className="pl-2">
          <ChatActivityChart date={new Date(+selectedYear, 0, 1)} />
        </CardContent>
      </Card>
    </>
  );
};
