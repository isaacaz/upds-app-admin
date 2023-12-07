import React, { useEffect, useState } from "react";
import { Panel } from "primereact/panel";
import { ScrollPanel } from "primereact/scrollpanel";
import { Badge } from "primereact/badge";
import { DataView } from "primereact/dataview";
//import './chat.css';
import { Avatar } from "primereact/avatar";
import { getAllData } from "../services/updsRespondeService";
import {
  getAllChatsOrderedByLastMessageDate,
  getChatsRealtime,
} from "../services/chatService";
import Mensajes from "../components/Mensajes";
//import 'react-chat-elements/dist/main.css'
import { BiNotification } from "react-icons/bi";
import { IoMdNotifications } from "react-icons/io";
import { Button } from "primereact/button";

const ChatApp = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [limit, setLimit] = useState(10);
  const [chats, setChats] = useState([]);
  const [isLoadingGetData, setIsLoadingGetData] = useState(false);

  const selectUser = (user) => {
    setSelectedUser(null);

    setTimeout(() => {
      setSelectedUser(user);
    }, 50);
  };

  const onLoadChats = () => {
    loadChats();
  };

  const loadChats = async (limite = 10) => {
    setIsLoadingGetData(true);
    await getChatsRealtime(setChats, limite);
    setIsLoadingGetData(false);
  };

  const UserTemplate = ({ user }) => {
    const isSelected = selectedUser == user.id;
    return (
      <div
        className={`gap-3 flex items-center justify-between  cursor-pointer rounded-xl p-3 ${
          isSelected ? "bg-blue-300" : ""
        }`}
        onClick={() => selectUser(user.id)}
      >
        <Avatar
          label={user?.uname[0] || "XXX"}
          size="normal"
          style={{ backgroundColor: "#2196F3", color: "#ffffff" }}
          shape="circle"
        />
        <label className="flex-1">{user?.uname}</label>

        {user?.isRead == 0 ? (
          <Badge
            value={<IoMdNotifications size={15} />}
            severity="info"
          ></Badge>
        ) : (
          <div></div>
        )}
      </div>
    );
  };

  useEffect(() => {
    loadChats();
  }, []);

  useEffect(() => {
    console.log(chats);
  }, [chats]);
  return (
    <div className="flex flex-column md:flex-row gap-2">
      <Panel
        header="Usuarios"
        className="max-w-[700px]"
      >
        {chats.map((user) => (
          <UserTemplate
            user={user}
            key={user.id}
          />
        ))}

        <Button
          disabled={isLoadingGetData}
          label="Cargar mas chats"
          className="w-full mt-5"
          onClick={() => {
            //  setLimit(limit => limit + 5)
            loadChats(limit + 10);
            setLimit(limit + 10);
          }}
        />
        {/*     <DataView value={users} itemTemplate={userTemplate} layout="list" /> */}
      </Panel>

      <div className="flex-1 card">
        {selectedUser ? (
          <Mensajes
            chatId={selectedUser}
            onLoadChats={onLoadChats}
          />
        ) : (
          <div className="no-user-selected">
            Selecciona un usuario para ver sus mensajes
          </div>
        )}
        {/*    <ScrollPanel style={{ height: "calc(100vh - 200px)" }} className='custombar1' >

                    {messagesList}
                </ScrollPanel> */}
      </div>
    </div>
  );
};

export default ChatApp;
