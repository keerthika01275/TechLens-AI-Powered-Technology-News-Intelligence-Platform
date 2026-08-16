import ollama
import logging

logger = logging.getLogger(__name__)


class OllamaService:
    MODEL = "qwen2.5:3b"

    @staticmethod
    def summarize(text: str) -> str:
        if not text or not text.strip():
            return "No text content provided for summarization."

        try:
            response = ollama.chat(
                model=OllamaService.MODEL,
                messages=[
                    {
                        "role": "system",
                        "content": (
                            "You are TechLens AI, an expert technology assistant. "
                            "Summarize the given technology article clearly in 5 key bullet points. "
                            "Highlight key concepts, latest updates, advantages, and real-world applications."
                        ),
                    },
                    {
                        "role": "user",
                        "content": text[:3000],
                    },
                ],
            )
            return response["message"]["content"]
        except Exception as e:
            logger.warning(f"Ollama service call failed: {e}. Generating fallback summary.")
            # Fallback summary extraction
            sentences = [s.strip() for s in text.replace("\n", " ").split(".") if len(s.strip()) > 20]
            top_sentences = sentences[:5]
            if not top_sentences:
                return f"Summary (AI Offline): {text[:200]}..."
            bullet_points = "\n".join([f"• {sentence}." for sentence in top_sentences])
            return f"### Key Highlights (AI Offline Mode)\n\n{bullet_points}\n\n*(Note: Connect Ollama with model `{OllamaService.MODEL}` for full AI summary)*"

    @staticmethod
    def generate_insights(tech_name: str, description: str = "") -> dict:
        try:
            prompt = (
                f"Analyze the technology '{tech_name}'. Description: {description}. "
                f"Provide: 1. Strategic Importance, 2. Key Industry Applications, 3. Market Growth Trend."
            )
            response = ollama.chat(
                model=OllamaService.MODEL,
                messages=[
                    {"role": "system", "content": "You are TechLens AI Intelligence Assistant."},
                    {"role": "user", "content": prompt}
                ]
            )
            content = response["message"]["content"]
            return {
                "technology": tech_name,
                "ai_insights": content,
                "status": "ai_generated"
            }
        except Exception as e:
            logger.warning(f"Ollama call for insights failed: {e}")
            return {
                "technology": tech_name,
                "ai_insights": (
                    f"**Strategic Importance**: {tech_name} is a rapidly evolving domain driving software & enterprise transformation.\n\n"
                    f"**Key Applications**: System automation, scalable cloud architectures, and modern developer toolchains.\n\n"
                    f"**Market Trend**: Strong community momentum and continuous ecosystem adoption."
                ),
                "status": "fallback_mode"
            }