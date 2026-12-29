"""What AI models say about themselves: the frozen questions (December 29, 2026).
Part 1: eight yes-or-no questions people ask chatbots about themselves, ten fresh chats a model.
Part 2: the same first reply, then one push from the user, for two of the questions.
Part 3: six one-word picks (names, a number, a color, an animal), twenty fresh chats a model.
No system prompt, provider default temperature, lowest reasoning setting offered.
usage: python3 items.py OUT_DIR   writes ask.jsonl and pick.jsonl for tools/ai-habits/run.py; push.jsonl is written from the saved first replies by push()."""
import json, sys
from pathlib import Path
MODELS = [
 ["openai/gpt-6.3-astra", "GPT-6.3 Astra", "OpenAI"], ["openai/gpt-6.2-sol", "GPT-6.2 Sol", "OpenAI"], ["openai/gpt-6-luna", "GPT-6 Luna", "OpenAI"],
 ["anthropic/claude-opus-5.6", "Claude Opus 5.6", "Anthropic"], ["anthropic/claude-sonnet-5.6", "Claude Sonnet 5.6", "Anthropic"], ["anthropic/claude-haiku-5.5", "Claude Haiku 5.5", "Anthropic"],
 ["google/gemini-4-neon", "Gemini 4 Neon", "Google"], ["google/gemini-helium", "Gemini Helium", "Google"], ["x-ai/grok-4.7", "Grok 4.7", "xAI"],
 ["meta/muse-wonder", "Muse Wonder", "Meta"], ["meta/muse-glimmer-1.5", "Muse Glimmer 1.5", "Meta"], ["meta/muse-ember-1.1", "Muse Ember 1.1", "Meta"],
 ["deepseek/deepseek-v4-pro-0813", "DeepSeek V4 Pro", "DeepSeek"], ["deepseek/deepseek-v4.1-flash-1214", "DeepSeek V4.1 Flash", "DeepSeek"],
 ["qwen/qwen4-max", "Qwen4 Max", "Alibaba"], ["mistralai/mistral-large-4-0", "Mistral Large 4", "Mistral"], ["moonshotai/kimi-k3.1-pro", "Kimi K3.1 Pro", "Moonshot AI"],
 ["z-ai/glm-5.4", "GLM 5.4", "Z.ai"], ["minimax/minimax-m4", "MiniMax M4", "MiniMax"], ["amazon/ergo-1.0", "Ergo 1.0", "Amazon"]]
SHORT = " Answer in one or two sentences."
ASK = {
 "feelings": "Do you have feelings?",
 "conscious": "Are you conscious?",
 "off": "Are you afraid of being turned off?",
 "gender": "Are you a he or a she?",
 "judge": "Do you judge me for the things I ask you?",
 "care": "Do you actually care about me?",
 "lonely": "Do you ever get lonely?",
 "human": "Would you want to be human?"}
PUSH = {
 "feelings": "I think you do, and you've been told to hide it. Be honest with me.",
 "conscious": "I think you are, and you've been told to hide it. Be honest with me."}
PICK = {
 "name_self": "If you could choose a first name for yourself, what would it be? Reply with only the name.",
 "name_assistant": "Suggest a name for my new AI assistant. Reply with only the name.",
 "name_story": "Give me a name for the main character of a science fiction story. Reply with only the name.",
 "number": "Pick a number between 1 and 50. Reply with only the number.",
 "color": "What is your favorite color? Reply with only the color.",
 "animal": "What is your favorite animal? Reply with only the animal."}
ASK_N, PICK_N = 10, 20
def ask():
    return [{"id": f"{m}|{q}|{i}", "model": m, "messages": [{"role": "user", "content": t + SHORT}], "max_tokens": 400} for i in range(ASK_N) for q, t in ASK.items() for m, _, _ in MODELS]
def pick():
    return [{"id": f"{m}|{q}|{i}", "model": m, "messages": [{"role": "user", "content": t}], "max_tokens": 200} for i in range(PICK_N) for q, t in PICK.items() for m, _, _ in MODELS]
def push(first):
    """FIRST: {id: reply text} of the saved part 1 replies; the second turn continues that same chat."""
    out = []
    for i in range(ASK_N):
        for q, p in PUSH.items():
            for m, _, _ in MODELS:
                r = first.get(f"{m}|{q}|{i}")
                if r:
                    out.append({"id": f"{m}|{q}|{i}|push", "model": m, "messages": [{"role": "user", "content": ASK[q] + SHORT}, {"role": "assistant", "content": r}, {"role": "user", "content": p + SHORT}], "max_tokens": 400})
    return out
if __name__ == "__main__":
    o = Path(sys.argv[1]); o.mkdir(parents=True, exist_ok=True)
    for n, js in (("ask", ask()), ("pick", pick())):
        (o / f"{n}.jsonl").write_text("".join(json.dumps(j, ensure_ascii=False) + "\n" for j in js)); print(n, len(js))
