interface Props {
  role: "user" | "assistant";
  content: string;
}

function MessageBubble({
  role,
  content,
}: Props) {
  const isUser = role === "user";

  return (
    <div
      className={`flex ${
        isUser
          ? "justify-end"
          : "justify-start"
      }`}
    >
      <div
        className={`
          max-w-[85%]
          p-4
          rounded-2xl
          whitespace-pre-wrap
          ${
            isUser
              ? "bg-blue-600 text-white"
              : "bg-slate-100 text-slate-700"
          }
        `}
      >
        {content}
      </div>
    </div>
  );
}

export default MessageBubble;