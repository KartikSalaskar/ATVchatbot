import { Headset, RotateCcw } from "lucide-react";

interface ChatHeaderProps {
  onEscalate: () => void;
  onReset: () => void;
  hasMessages: boolean;
}

const ChatHeader = ({ onEscalate, onReset, hasMessages }: ChatHeaderProps) => {
  return (
    <header className="flex items-center justify-between border-b border-border bg-card/80 backdrop-blur-sm px-4 py-3 sm:px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold text-sm">
          ATV
        </div>
        <div>
          <h2 className="text-sm font-bold text-foreground leading-tight">
            ATV Support
          </h2>
          <p className="text-[11px] text-accent font-medium">Online</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {hasMessages && (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <RotateCcw size={14} />
            <span className="hidden sm:inline">New Chat</span>
          </button>
        )}
        <button
          onClick={onEscalate}
          className="flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/20"
        >
          <Headset size={14} />
          <span>Talk to Agent</span>
        </button>
      </div>
    </header>
  );
};

export default ChatHeader;
