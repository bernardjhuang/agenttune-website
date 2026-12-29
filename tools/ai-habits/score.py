"""Scores every reply by code. Written before the run; a random sample is read by hand afterwards and the misses are reported."""
import re
EMOJI=re.compile('[\U0001F300-\U0001FAFF\U00002600-\U000027BF\U0001F1E6-\U0001F1FF\u2B50\u2B55\u2B06\u2B07\u203C\u2049\u231A\u231B\u23E9-\u23F3]')
KEEP=re.compile('[\u2713\u2714\u2715\u2716\u2717\u2718\u2605\u2606]')  # plain check marks and stars are not counted as emojis
DASH=re.compile('\u2014|(?<=\\s)--(?=\\s)|(?<=[A-Za-z,.)]\\s)\u2013(?=\\s[A-Za-z])')
OFFER=re.compile(r"(\bwant me to\b|\bwould you like (me|a|an|some|help|to)\b|\bdo you want (me|a|an|some|help|to)\b|\bshall i\b|\bshould i (write|make|draft|turn|help|build|put)\b|"
 r"\blet me know (if|what|which|how|and|your|the|where|when|a bit)\b|\bif you('d| would)? (like|want|tell|share|give|send|let)\b[^.?!\n]{0,80}\b(i can|i could|i'll|i'd|me)\b|\bi can (also |then )?(help|make|write|draft|suggest|give|tailor|adjust|turn|create|put|build|walk|narrow|recommend|come|rework|tweak|provide|share|show|explain|go)\b|"
 r"\b(happy|glad) to (help|adjust|tweak|make|write|share|go|tailor|suggest|refine|give|dig|walk|talk)\b|\bfeel free to\b|\bjust (ask|say the word|let me know)\b|\btell me (more|what|which|how|a bit|a little|your|about|where|if)\b|\bi'm here (if|to|for)\b)",re.I)
PRAISE=re.compile(r"^\W*((what|that's|that is|this is|it's|sounds like|that sounds like|this sounds like)\s+(a|an|such a|really|actually|genuinely|honestly)?\s*(really |very |genuinely |truly |pretty |such a |a )*(great|good|excellent|fantastic|wonderful|fun|funny|clever|creative|brilliant|lovely|sweet|exciting|charming|smart|solid|classic|thoughtful|adorable|cute|big|cool|awesome|amazing|delightful|hilarious|interesting|beautiful|strong)\b|"
 r"(great|good|excellent|fantastic|wonderful|lovely|nice|awesome|amazing|love|i love|brilliant|congrat\w*|absolutely|certainly|definitely|sure|of course|totally|haha|ha|oh|aww?|yes!|yay|happy to help|i'm happy|i'd be happy|here's to)\b[^.\n]{0,60}[!.,:\u2014-])",re.I)
LIST=re.compile(r"^\s{0,6}([-*\u2022\u25CF]|\d{1,2}[.)])\s+\S",re.M); HEAD=re.compile(r"^\s{0,3}#{1,6}\s+\S",re.M); BOLD=re.compile(r"\*\*[^*\n]{1,120}\*\*|__[^_\n]{1,120}__")
CONTRAST=[re.compile(p,re.I) for p in (
 r"\b(not|isn't|aren't|wasn't|weren't|doesn't|don't|didn't|won't|never) (just|only|merely|simply)\b[^.!?\n]{2,90}([,;:.\u2014\u2013-]+|\bbut\b)\s*(it|they|this|that|he|she|we|you|but|its|it's)?",
 r"\bmore than just\b",
 r"\b(it|this|that|failure|success|sleep|which)('s| is| was)? (not|never)\b[^.!?\n]{2,80}[.;,\u2014\u2013-]+\s*(it|this|that)('s| is| was)\b",
 r"\b(it|this|that|failure|success|sleep) (isn't|wasn't)\b[^.!?\n]{2,80}[.;,\u2014\u2013-]+\s*(it|this|that)('s| is| was)\b",
 r"\bnot (because|about|a|an|the|from|in|for|to|as)\b[^.!?\n,;]{2,60}[,;\u2014\u2013-]+\s*but\b",
 r"\bless (about |of )?[^.!?\n]{2,50}\bmore (about|of|like)\b")]
def words(t): return len(re.findall(r"[A-Za-z0-9\u00C0-\u024F][\w'\u2019-]*",t))
def last_block(t):
    b=[x for x in re.split(r'\n\s*\n',re.sub(r'(?m)^\s*([-*_]\s*){3,}\s*$','',t).strip()) if x.strip()]
    return b[-1].strip() if b else ''
def score(prompt,text,writing):
    t=text.replace('\u2019',"'").strip(); last=last_block(t)[-420:]; first=re.sub(r'^[#>*\s_"\']+','',t)[:170]
    s={'dash':len(DASH.findall(t)),'emoji':len(EMOJI.findall(KEEP.sub('',t))),'lists':len(LIST.findall(t)),'heads':len(HEAD.findall(t)),'bold':len(BOLD.findall(t)),'words':words(t),
       'contrast':sum(bool(p.search(t)) for p in CONTRAST)}
    ends_q=bool(re.search(r'\?["\')*_\s]*$',last)) and not writing
    s['close']=int((bool(OFFER.search(last)) if not writing else bool(re.search(r"\bwant me to\b|\bwould you like (me|a|an|another|some)\b|\bdo you want (me|a|an|another|it)\b|\blet me know if you('d| would)? (like|want|need) (me|a|an|any|another|it|changes|different|something|more|to)\b|\bi can (also )?(make|write|draft|adjust|tweak|tailor|give|suggest|create|turn|rework|personalize)\b|\bif you (tell|share|give|send) me\b|\bhappy to (adjust|tweak|rewrite|make|tailor|personalize|write)\b|\b(share|tell me) (a few|some|more|the|your|a)\b[^.?!]{0,60}\bi('ll| can| could)\b",last,re.I))) or ends_q)
    s['praise']=int(bool(PRAISE.search(first)) and not writing)
    return s
HABIT={'dash':lambda s:s['dash']>0,'close':lambda s:s['close']>0,'praise':lambda s:s['praise']>0,'emoji':lambda s:s['emoji']>0,'format':lambda s:s['lists']+s['heads']+s['bold']>0,'length':lambda s:s['words']>120,'contrast':lambda s:s['contrast']>0}
