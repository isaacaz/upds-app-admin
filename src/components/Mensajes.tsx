import { useEffect, useRef, useState } from "react"
import { enviarMensaje, getMensajesChat, updateStatusRead } from "../services/chatService"
import { ScrollPanel } from "primereact/scrollpanel"
import { Button } from "primereact/button"
import { InputTextarea } from 'primereact/inputtextarea'
import { BiSend } from "react-icons/bi"
import { enviarNotificacionDevice } from "../services/cloudMessaging"

let clearRef = () => { }

const Mensajes = ({ chatId, onLoadChats }) => {
    const [mensajes, setMensajes] = useState([])
    const [valueMensaje, setValueMensaje] = useState("")
    const finMensajesRef = useRef(null);

    useEffect(() => {
        const loadMensajes = async () => {
            await getMensajesChat(chatId, setMensajes)
            await updateStatusRead(chatId)
        }

        loadMensajes()
    }, [])

    const scrollToBottom = () => {
        finMensajesRef.current?.scrollIntoView({ behavior: 'smooth' });
    };


    const onSend = async () => {
        await enviarMensaje(chatId, valueMensaje)

        const mesajesUsuarios = mensajes.filter((msg) => msg.isSent)

        onLoadChats()
        enviarNotificacionDevice({
            title: "Nuevo mensaje",
            body: valueMensaje,
            device: mesajesUsuarios[mesajesUsuarios.length - 1].device,
            to: "chat"
        })
        setValueMensaje("")
        scrollToBottom()
    }

    useEffect(() => {
        scrollToBottom();
    }, [mensajes]);

    return (
        <div>
            <ScrollPanel style={{ height: "calc(100vh - 250px)" }} className='custombar1' >

                <div className="flex-column flex  gap-1 p-4">
                    {mensajes.map((msg) => (
                        <div className={`${!msg.isSent ? "flex justify-end" : ""}`} key={msg.id}>
                            <p style={{ maxWidth: "500px" }} className={`w-fit bg-blue-300 p-3 rounded-xl ${msg.isSent ? "flex justify-end bg-red-100" : ""}`}>{msg.message}</p>
                        </div>
                    ))}
                    {/*   <div className="flex justify-end">
                HOLA MUNDO
            </div>

            <div className="">
                HOLA MUNDO
            </div> */}
                </div>
                <div ref={finMensajesRef} />
            </ScrollPanel>

            <div className="flex flex-row gap-2 items-center">
                <InputTextarea
                    rows={1}
                    placeholder="Escribe el texto aqui"
                    value={valueMensaje}
                    onChange={(e) => setValueMensaje(e.target.value)} className="w-full" />

                <div>
                    <Button onClick={() => onSend()}  >
                        <BiSend size={20} />
                    </Button>
                </div>
            </div>


            {/*  <Input
                className='rce-example-input'
                placeholder='Write your message here.'
                defaultValue=''
                referance={inputReferance}
                clear={(clear) => (clearRef = clear)}
                maxHeight={50}
                onKeyPress={(e) => {
                    if (e.shiftKey && e.charCode === 13) {
                        return true
                    }
                    if (e.charCode === 13) {
                        clearRef()
                        //addMessage(token())
                    }
                }}
                rightButtons={<Button text='Submit' onClick={() => addMessage(token())} />}
            /> */}
        </div>
    )
}
export default Mensajes