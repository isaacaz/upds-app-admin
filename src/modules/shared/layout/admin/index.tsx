import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, Outlet } from "react-router-dom";
import NavUser from "./nav-user";
import NavLink from "./nav-link";

import { Suspense } from "react";
import { links } from "./links";
import ThemeSwitch from "@/components/custom/theme/theme-switch";
import { Loader } from "../../components/loader";
import { ScrollArea } from "@/components/ui/scroll-area";
import Copyrigth from "../../components/copyrigth";
import { BASE_URL } from "@/lib/constants";

export default function LayoutAdmin() {
  const menu = links.map((link) => <NavLink {...link} key={link.to} />);

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r  md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link to="/" className="flex items-center gap-2 font-semibold">
              <img
                src={`${BASE_URL}/img/default-upds.png`}
                className="h-6 w-6"
              />
              <span className="">UPDS APP</span>
            </Link>
            {/*  <Button variant="outline" size="icon" className="ml-auto h-8 w-8">
              <Bell className="h-4 w-4" />
              <span className="sr-only">Toggle notifications</span>
            </Button> */}
          </div>
          <div className="flex-1">
            {/*         <div className="px-2 py-2">
              <AccountSwitch className="w-full" />
            </div> */}
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4 gap-1">
              {menu}
            </nav>
          </div>
          {/*   <div className="mt-auto p-4">
            <Card x-chunk="dashboard-02-chunk-0">
              <CardHeader className="p-2 pt-0 md:p-4">
                <CardTitle>Upgrade to Pro</CardTitle>
                <CardDescription>
                  Unlock all features and get unlimited access to our support
                  team.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
                <Button size="sm" className="w-full">
                  Upgrade2
                </Button>
              </CardContent>
            </Card>
          </div> */}
        </div>
      </div>

      <div className="grid">
        <header className="flex h-[var(--header-height)] items-center gap-4 border-b   px-4 lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <nav className="grid gap-2 text-lg font-medium">{menu}</nav>
              {/*   <div className="mt-auto">
                <Card>
                  <CardHeader>
                    <CardTitle>Upgrade to Pro</CardTitle>
                    <CardDescription>
                      Unlock all features and get unlimited access to our
                      support team.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button size="sm" className="w-full">
                      Upgrade
                    </Button>
                  </CardContent>
                </Card>
              </div> */}
            </SheetContent>
          </Sheet>

          <div className="w-full flex-1"></div>

          <div className="flex items-center gap-2">
            <ThemeSwitch />
            <NavUser />
          </div>
        </header>

        <ScrollArea type="always">
          <main className="flex  flex-col  h-[calc(100svh-var(--header-height))]">
            <Suspense
              fallback={
                <Loader className="h-[calc(100svh-var(--header-height))]" />
              }
            >
              <div className=" flex-1 ">
                <Outlet />
              </div>
            </Suspense>

            <p className="sticky top-0">
              <Copyrigth className="text-xs px-8 pt-4" />
            </p>
          </main>
        </ScrollArea>
      </div>
    </div>
  );
}
