import { Wrench, BookOpen, CalendarCheck, ShieldCheck, Info } from "lucide-react";

interface ChatWelcomeProps {
  onQuickAction: (action: string) => void;
}

const quickActions = [
  { label: "Troubleshooting", icon: Wrench, description: "Diagnose issues" },
  { label: "Maintenance Guide", icon: BookOpen, description: "Care & upkeep" },
  { label: "Book Service", icon: CalendarCheck, description: "Schedule a visit" },
  { label: "Warranty Support", icon: ShieldCheck, description: "Claims & coverage" },
  { label: "Product Information", icon: Info, description: "Specs & details" },
];

const ChatWelcome = ({ onQuickAction }: ChatWelcomeProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-8 px-4 py-12 animate-slide-up">
      {/* Status indicator */}
      <div className="flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5">
        <span className="h-2 w-2 rounded-full bg-accent animate-pulse-glow" />
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Online 24/7
        </span>
      </div>

      {/* Heading */}
      <div className="text-center max-w-md">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          ATV Service Assistant
        </h1>
        <p className="mt-3 text-base text-muted-foreground leading-relaxed">
          Your digital crew chief. Get instant help with troubleshooting, maintenance, service booking, and more.
        </p>
      </div>

      {/* Quick actions */}
      <div className="grid w-full max-w-lg grid-cols-2 gap-3 sm:grid-cols-3">
        {quickActions.map(({ label, icon: Icon, description }) => (
          <button
            key={label}
            onClick={() => onQuickAction(label)}
            className="group flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/50 hover:bg-secondary active:scale-[0.97]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
              <Icon size={20} strokeWidth={2} />
            </div>
            <span className="text-sm font-semibold text-foreground">{label}</span>
            <span className="text-[11px] text-muted-foreground leading-tight">{description}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChatWelcome;
