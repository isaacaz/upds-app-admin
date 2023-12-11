import { Avatar } from "primereact/avatar";
import { Tag } from "primereact/tag";
import { Link, Outlet, useParams } from "react-router-dom";
import { useChat } from "../../hooks/useChat";
import clsx from "clsx";
import { FaExclamation, FaUsers } from "react-icons/fa";
import { format, isToday, differenceInDays } from "date-fns";
import { BiChat, BiRefresh } from "react-icons/bi";
import { Button } from "primereact/button";
import { useState } from "react";

const Chat = () => {
  const { id } = useParams();
  const [limit, setLimit] = useState(3);

  const { data } = useChat({
    limit,
  });

  const moreChats = () => [setLimit((prev) => prev + 3)];

  function formatearFecha(fecha: Date) {
    const hoy = new Date();

    if (isToday(fecha)) {
      return format(fecha, "HH:mm a");
    } else {
      const diferenciaDias = differenceInDays(hoy, fecha);

      if (diferenciaDias === 1) {
        return "ayer";
      } else if (diferenciaDias === 2) {
        return "anteayer";
      } else if (diferenciaDias > 2 && diferenciaDias <= 7) {
        return `hace ${diferenciaDias} días`;
      } else {
        return format(fecha, "dd/MM/yy");
      }
    }
  }

  return (
    <div className="grid h-full w-full grid-cols-1 xl:grid-cols-12">
      <div className="border-r dark:border-[#122949] bg-gray-100/40 lg:block dark:bg-transparent  col-span-3">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-[60px] items-center border-b dark:border-[#122949] px-6">
            <h2 className="font-semibold flex gap-2">
              <FaUsers /> Usuarios
            </h2>
          </div>
          <div className="flex-1 overflow-auto">
            <nav className="grid items-start px-4 text-sm font-medium">
              {data.map((user) => (
                <Link to={`/chat/${user.id}`} key={user.id}>
                  <div
                    className={clsx([
                      "hover:bg-gray-100d  flex items-center gap-3 rounded-lg p-3 text-gray-500 transition-all hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-50",
                      {
                        "bg-gray-200 dark:bg-[#122949] dark:text-white":
                          user.id === id,
                        "dark:hover:dark:bg-[#12294974]": user.id !== id,
                      },
                    ])}
                  >
                    <div>
                      <Avatar
                        label={user.uname[0] || "U"}
                        size="normal"
                        style={{ backgroundColor: "#2196F3", color: "#ffffff" }}
                        shape="circle"
                      />
                    </div>

                    <span className="flex-1 !m-0">{user.uname || "GUESS"}</span>
                    <div className="flex flex-col items-center justify-center text-center">
                      <p className="!m-1">
                        {formatearFecha(user.latestMessage)}
                      </p>
                      {!user.isRead ? (
                        <Tag className="ml-auto h-6 w-6 rounded-full" value="">
                          <FaExclamation size={10} />
                        </Tag>
                      ) : (
                        <div className=" h-6 w-6l"></div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}

              <Button
                icon={<BiRefresh />}
                text
                className="!w-full"
                onClick={moreChats}
              />
            </nav>
          </div>
        </div>
      </div>

      <div className="flex flex-col col col-span-9">
        <header className="flex h-14 lg:h-[60px] items-center gap-4 border-b dark:border-[#122949] bg-gray-100/40 px-6 dark:bg-transparent">
          <h2 className="font-semibold flex gap-2">
            <BiChat /> Chat
          </h2>
        </header>

        {id ? (
          <main className="flex flex-1 flex-col gap-4 p-0">
            <Outlet />
          </main>
        ) : (
          <p className="grid place-content-center h-full p-10">
            Selecciona un usuario para poder cargar los mensajes
          </p>
        )}
      </div>
    </div>
  );
};
export default Chat;
