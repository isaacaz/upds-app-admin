import chatwoot from "../enviroment/chatwoot";

export const sendMessageChatWoot = async (payload: any) => {
  const headers = new Headers();
  headers.append("api_access_token", chatwoot.api_access_token);
  headers.append("Content-Type", "application/json");

  const raw = JSON.stringify({
    content: payload.content,
    message_type: payload.message_type,
    private: true,
    content_type: "input_email",
    content_attributes: {},
  });

  const requestOptions = {
    method: "POST",
    headers: headers,
    body: raw,
  };

  const response = fetch(
    "https://f4b7-181-188-150-34.ngrok-free.app/api/v1/accounts/1/conversations/{conversation_id}/messages",
    requestOptions
  );

  const data = (await response).json();
  console.log("🚀 ~ sendMessageChatWoot ~ data:", data);
  return data;
};
