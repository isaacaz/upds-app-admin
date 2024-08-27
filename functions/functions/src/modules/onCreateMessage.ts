import { environment } from "./../enviroment/environment";
import axios, { AxiosInstance } from "axios";
import { ContactCreate } from "../types/chatwoot";

export class ChatWootService {
  private api: AxiosInstance;

  constructor(accountId = 1) {
    //    this.accountId = accountId;
    this.api = axios.create({
      baseURL: `${environment.chatwoot.base_url}/api/v1/accounts/${accountId}`,
      headers: {
        "Content-Type": "application/json",
        api_access_token: environment.chatwoot.api_access_token,
      },
    });
  }

  async createContact(payload: ContactCreate): Promise<any> {
    try {
      const response = await this.api.post("/contacts", payload);
      console.log(
        "🚀 ~ ChatWootService ~ createContact ~ response:",
        response.data
      );
      return response.data;
    } catch (error) {
      console.error("Error creating contact:", error);
      throw error;
    }
  }

  // Crear una conversación
  async createConversation(contactId: string, inboxId: string): Promise<any> {
    try {
      const response = await this.api.post("/conversations", {
        source_id: contactId,
        inbox_id: inboxId,
      });
      return response.data;
    } catch (error) {
      console.error("Error creating conversation:", error);
      throw error;
    }
  }

  // Enviar un mensaje
  async sendMessage(conversationId: string, content: string): Promise<any> {
    try {
      const response = await this.api.post(
        `/conversations/${conversationId}/messages`,
        {
          content,
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error sending message:", error);
      throw error;
    }
  }
}
