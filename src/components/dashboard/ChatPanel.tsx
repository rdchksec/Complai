import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CONFIG } from "@/config";
import { Send } from "lucide-react";
import OpenAI from "openai";
import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";

interface Message {
	role: "user" | "assistant";
	content: string;
}

interface ChatPanelProps {
	country: string;
}

const ChatPanel = ({ country }: ChatPanelProps) => {
	const [messages, setMessages] = useState<Message[]>([
		{
			role: "assistant",
			content: `Hello! I'm your crypto tax advisor for ${country}. How can I help?`,
		},
	]);

	const [input, setInput] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const threadIdRef = useRef<string | null>(null);

	const client = new OpenAI({
		apiKey: CONFIG.openaiApiKey,
		dangerouslyAllowBrowser: true,
	});

	// Create a thread once
	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		(async () => {
			const thread = await client.beta.threads.create();
			threadIdRef.current = thread.id;
			console.log("Thread created:", thread.id);
		})();
	}, []);

	const handleSend = async () => {
		if (!input.trim() || !threadIdRef.current) return;

		const userText = input;
		setInput("");

		// Add user message to UI
		const userMessage: Message = { role: "user", content: userText };
		setMessages((prev) => [...prev, userMessage]);
		setIsLoading(true);

		// Add user message to thread
		await client.beta.threads.messages.create(threadIdRef.current, {
			role: "user",
			content: userText,
		});

		// Start a streamed run
		const stream = client.beta.threads.runs.stream(threadIdRef.current, {
			assistant_id: CONFIG.openaiAssistantId,
			instructions: `Provide crypto tax advisory relevant to ${country}.`,
		});

		let buffer = "";
		let assistantIndex: number | null = null;

		// when first text comes in → create assistant bubble
		stream.on("textCreated", () => {
			assistantIndex = messages.length + 1;
			setMessages((prev) => [...prev, { role: "assistant", content: "" }]);
		});

		// delta token
		stream.on("textDelta", (delta) => {
			buffer += delta.value;

			setMessages((prev) => {
				const updated = [...prev];
				updated[assistantIndex!] = {
					role: "assistant",
					content: buffer,
				};
				return updated;
			});
		});

		// output finished
		stream.on("textDone", () => {
			setIsLoading(false);
		});

		stream.on("error", (err) => {
			console.error("Stream error:", err);
			setIsLoading(false);
		});
	};

	return (
		<div className="flex flex-col w-full md:w-1/2 bg-background">
			<div className="p-4 border-b">
				<h2 className="text-xl font-semibold">AI Tax Advisor</h2>
				<p className="text-sm text-muted-foreground">
					Ask questions about crypto tax compliance
				</p>
			</div>

			<ScrollArea className="flex-1 p-4">
				<div className="space-y-4">
					{messages.map((m, i) => (
						<div
							key={`${i}-${m.role}}`}
							className={`flex ${
								m.role === "user" ? "justify-end" : "justify-start"
							}`}
						>
							<div
								className={`rounded-lg px-4 py-3 max-w-[85%] text-sm whitespace-pre-line ${
									m.role === "user"
										? "bg-primary text-primary-foreground"
										: "bg-muted"
								}`}
							>
								<Markdown>{m.content}</Markdown>
							</div>
						</div>
					))}

					{isLoading && (
						<div className="flex justify-start">
							<div className="px-4 py-3 text-sm rounded-lg bg-muted">
								Thinking...
							</div>
						</div>
					)}
				</div>
			</ScrollArea>

			<div className="p-4 border-t">
				<div className="flex gap-2">
					<Input
						placeholder="Ask about tax implications..."
						value={input}
						onChange={(e) => setInput(e.target.value)}
						disabled={isLoading}
						onKeyDown={(e) => e.key === "Enter" && handleSend()}
					/>
					<Button onClick={handleSend} disabled={isLoading} size="icon">
						<Send className="w-4 h-4" />
					</Button>
				</div>
			</div>
		</div>
	);
};

export default ChatPanel;
