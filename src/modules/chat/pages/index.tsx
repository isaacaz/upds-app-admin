import { ChatLayout } from "@/modules/chat/components/chat-layout";

export default function HomeChat() {
  const layout = localStorage.getItem("react-resizable-panels:layout");
  const defaultLayout = layout ? JSON.parse(layout) : undefined;

  return (
    <main className="h-[calc(100svh-var(--header-height))] ">
      <div className="z-10 border rounded-lg w-full h-full text-sm lg:flex">
        <ChatLayout defaultLayout={defaultLayout} navCollapsedSize={8} />
      </div>
    </main>
  );
}
