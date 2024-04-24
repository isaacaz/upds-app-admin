import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type LoaderProps = HTMLAttributes<HTMLDivElement>;

export const Loader: React.FC<LoaderProps> = (props) => {
  const { className, ...rest } = props;
  return (
    <div
      {...rest}
      className={cn([
        "flex justify-center items-center h-screen bg-background",
        className,
      ])}
    >
      <div className="relative">
        <div className="animate-spin rounded-full  size-44 border-t-2 border-b-2 border-primary"></div>
        <div className="absolute top-0 left-0 right-0 bottom-0 grid place-items-center">
          <img
            src="/upds-app/img/default-upds.png"
            className="size-28 animate-pulse"
            alt="Logo Upds"
          />
        </div>
      </div>
    </div>
  );
};
