import { MessageCircle } from "lucide-react";

export default function FabChat() {
  return (
    <button
      type="button"
      className="fab-chat"
      aria-label="Open chat"
    >
      <MessageCircle size={26} strokeWidth={2} />
    </button>
  );
}
