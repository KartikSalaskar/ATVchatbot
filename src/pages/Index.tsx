import { useState, useRef, useEffect, useCallback } from "react";
import ChatHeader from "@/components/ChatHeader";
import ChatWelcome from "@/components/ChatWelcome";
import ChatMessage, { TypingIndicator, type Message } from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import { toast } from "sonner";

const botResponses: Record<string, string> = {
  Troubleshooting:
    "Let's diagnose the issue. Can you describe what's happening?\n\n1. **Engine won't start**\n2. **Strange noises**\n3. **Overheating**\n4. **Electrical issues**\n5. **Other**\n\nJust type the number or describe it in your own words.",
  "Maintenance Guide":
    "Here's your ATV maintenance checklist:\n\n- **Engine Oil** — Check every 20 hours of use\n- **Air Filter** — Inspect weekly, replace monthly\n- **Tire Pressure** — Check before each ride (5-7 PSI)\n- **Coolant Level** — Top up every 50 hours\n- **Brake Pads** — Inspect every 100 hours\n\nWant me to walk you through any of these?",
  "Book Service":
    "I can help you schedule a service appointment.\n\nPlease provide:\n1. Your **ATV model & year**\n2. **Preferred date & time**\n3. **Type of service** (routine, repair, or inspection)\n\nI'll check availability at your nearest service center.",
  "Warranty Support":
    "For warranty support, I'll need:\n\n- **Serial number** (found on the frame)\n- **Date of purchase**\n- **Description of the issue**\n\nMost ATVs come with a **12-month limited warranty** covering manufacturing defects. Let me look up your coverage.",
  "Product Information":
    "Which product are you interested in?\n\n- **Trail Blazer 450** — Entry-level sport ATV\n- **Mud King 700** — Heavy-duty utility\n- **Summit X 1000** — High-performance racing\n- **Ranch Hand 500** — Farm & work\n\nPick one and I'll share full specs, pricing, and available accessories.",
};

const fallbackResponse =
  "Thanks for your message. I'm here to help with your ATV needs. You can ask about troubleshooting, maintenance, booking a service, warranty, or product information. How can I assist you today?";

const Index = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    });
  }, []);

  useEffect(scrollToBottom, [messages, isTyping, scrollToBottom]);

  const simulateResponse = useCallback(
    (userText: string) => {
      setIsTyping(true);
      const response = botResponses[userText] || fallbackResponse;
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: crypto.randomUUID(), role: "assistant", content: response },
        ]);
        setIsTyping(false);
      }, 800 + Math.random() * 600);
    },
    []
  );

  const handleSend = useCallback(
    (text: string) => {
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "user", content: text },
      ]);
      simulateResponse(text);
    },
    [simulateResponse]
  );

  const handleReset = () => {
    setMessages([]);
    setIsTyping(false);
  };

  const handleEscalate = () => {
    toast.info("Connecting you to a live service agent…", {
      description: "Average wait time: ~2 minutes",
      duration: 4000,
    });
  };

  return (
    <div className="flex h-[100dvh] flex-col bg-background">
      <ChatHeader
        onEscalate={handleEscalate}
        onReset={handleReset}
        hasMessages={messages.length > 0}
      />

      {/* Messages area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto scrollbar-thin px-4 py-6 sm:px-6"
      >
        <div className="mx-auto max-w-2xl space-y-4">
          {messages.length === 0 && !isTyping ? (
            <ChatWelcome onQuickAction={handleSend} />
          ) : (
            <>
              {messages.map((msg) => (
                <ChatMessage key={msg.id} {...msg} />
              ))}
              {isTyping && <TypingIndicator />}
            </>
          )}
        </div>
      </div>

      {/* Input area */}
      <div className="border-t border-border bg-card/50 backdrop-blur-sm px-4 py-3 sm:px-6">
        <div className="mx-auto max-w-2xl">
          <ChatInput onSend={handleSend} disabled={isTyping} />
          <p className="mt-2 text-center text-[11px] text-muted-foreground">
            ATV Support AI • Responses are for guidance only
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
