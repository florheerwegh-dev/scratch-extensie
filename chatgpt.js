class ChatGPTExtension {
    constructor() {
        this.apiKey = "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";
    }

    getInfo() {
        return {
            id: "chatgpt",
            name: "ChatGPT",
            blocks: [
                {
                    opcode: "ask",
                    blockType: "reporter",
                    text: "ask ChatGPT [question]",
                    arguments: {
                        question: {
                            type: "string",
                            defaultValue: "Hello"
                        }
                    }
                }
            ]
        };
    }

    async ask({ question }) {
        try {
            const response = await fetch("https://api.openai.com/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + this.apiKey
                },
                body: JSON.stringify({
                    model: "gpt-4o-mini",
                    messages: [
                        { role: "user", content: question }
                    ]
                })
            });

            const data = await response.json();
            return data.choices?.[0]?.message?.content || "No response";
        } catch (err) {
            return "Error: " + err.message;
        }
    }
}

Scratch.extensions.register(new ChatGPTExtension());