import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TriangleAlert } from "lucide-react";

const CardError = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">Hubo un error :(</CardTitle>
        <TriangleAlert />
      </CardHeader>
      <CardContent>
        <CardDescription>No se pudo cargar la información.</CardDescription>
      </CardContent>
    </Card>
  );
};
export default CardError;
