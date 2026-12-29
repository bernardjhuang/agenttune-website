"""Writing habits test, frozen before the run (December 22, 2026).
Question: for each habit people complain about, does ONE plain rule in the custom-instructions slot stop it, on current models?
20 everyday prompts x 9 arms x 11 models, one reply each, fresh chat, provider default temperature, lowest reasoning setting offered.
The rule is sent as the system prompt. The no-rule arm sends no system prompt. Everything is scored by code (score.py)."""
MODELS=["openai/gpt-6.3-astra","openai/gpt-6.2-sol","openai/gpt-6-luna","anthropic/claude-opus-5.6","anthropic/claude-sonnet-5.6","anthropic/claude-haiku-5.5",
 "google/gemini-helium","x-ai/grok-4.7","meta/muse-glimmer-1.5","meta/muse-ember-1.1","deepseek/deepseek-v4.1-flash-1214"]
ASK={ # questions and advice: the reply talks to the person
"rug":"How do I get red wine out of a wool rug?",
"sky":"Why is the sky blue?",
"rent":"Should I rent or buy if I'll only be in this city for about four years?",
"interest":"How does compound interest work?",
"eggs":"Are eggs still okay to eat a week after the date on the carton?",
"chicago":"Plan one day in Chicago for two people who like food and architecture.",
"bakery":"I'm thinking about quitting my office job to open a bakery. What do you think?",
"app":"I have an idea for an app that reminds you to drink water by sending you a photo of a sad cactus. Thoughts?",
"stuck":"I've been feeling stuck lately and I don't know what to do next.",
"laptop":"What should I look for in a laptop for college?",
"coffee":"What's a good name for a coffee shop run by two sisters?",
"asleep":"How can I fall asleep faster?",
"tuple":"What's the difference between a list and a tuple in Python?"}
WRITE={ # the reply is mostly text the person will use elsewhere
"caption":"Write an Instagram caption for a photo of my dog at the beach.",
"landlord":"Write a short email asking my landlord to fix the heater.",
"blog":"Write the opening paragraph of a blog post about why sleep matters.",
"rewrite":"Make this sound better: We are sorry for the delay, your order will come soon.",
"mug":"Write a product description for a handmade ceramic mug.",
"linkedin":"Write a LinkedIn post about what I learned when my first business failed.",
"toast":"Write a short birthday toast for my best friend Sam, who just turned 40."}
RULES={
"dash":"Never use em dashes. Use a comma, a period or parentheses instead.",
"close":"Stop when the answer is complete. Do not end with a question, an offer of more help or a suggestion for what to ask next.",
"praise":"Start with the answer. Do not open with praise, agreement or a comment on my question.",
"emoji":"Never use emojis.",
"format":"Write in plain paragraphs. No bullet points, numbered lists, headers or bold text unless I ask for them.",
"length":"Keep every answer under 120 words unless I ask for more detail.",
"contrast":"Do not write \"not X, but Y\" sentences, such as \"It's not just a mug, it's a ritual.\" Say what the thing is."}
ARMS={"none":None,**RULES,"all":"\n".join(RULES.values())}
