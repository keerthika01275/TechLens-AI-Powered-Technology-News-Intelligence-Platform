import ollama


class OllamaService:
    MODEL = "qwen2.5:3b"

    @staticmethod
    def summarize(text: str) -> str:
        response = ollama.chat(
            model=OllamaService.MODEL,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are TechLens AI, an expert technology assistant. "
                        "Summarize the given technology article clearly in 5-8 bullet points. "
                        "Highlight key concepts, latest updates, advantages, and real-world applications."
                    ),
                },
                {
                    "role": "user",
                    "content": text,
                },
            ],
        )

        return response["message"]["content"]