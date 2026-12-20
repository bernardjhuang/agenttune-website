'use strict';
// These activities have their own evidence labels. They are not additional studies or survey instruments.
const items = [
 ['research/meta-muse-soul-md-comparison','Choose a Muse personality','Pick a reply, then reveal the rules behind it.','editorial_examples_and_protocol',['guides/muse-personality','guides/muse-soul-md-templates','tests/muse-soul-quiz']],
 ['tools/ai-word-limit-test','Check a word limit','Count a reply and compare it with five models.','reanalysis',['research/ai-cross-model-prompt-portability','guides/ai-custom-instructions-character-limits','guides/make-claude-more-direct']],
 ['research/grok-default-personality','Meet Grok’s default voice','Read real samples before changing a setting.','archive_and_protocol',['guides/grok-personality-settings','guides/grokbot-personality','models/grok']],
 ['guides/claude-voice-comparison','Choose a Claude voice','Compare pace, clarity and listening comfort.','listening_protocol',['guides/claude-voice-mode-voices','guides/claude-personality']],
 ['research/chatgpt-characteristics-vs-custom-instructions','Adjust ChatGPT’s tone','Compare warmth, enthusiasm and a written rule.','editorial_examples_and_protocol',['guides/chatgpt-personality-settings','guides/chatgpt-custom-instructions-examples','tools/custom-instructions-generator']],
 ['tools/muse-soul-md-diff','Restore lines in Soul.md','Compare two copies and choose what to keep.','local_utility',['tools/muse-soul-md-editor','guides/muse-memory-md-privacy-reset','guides/muse-soul-md-templates']],
 ['tools/ai-writing-cliche-checker','Find generic phrasing','Check a draft for patterns you might want to edit.','heuristic_with_examples',['research/ai-slop-fingerprint-benchmark-8-models','tools/instruction-checker','tests/ai-slop-sycophancy-challenge']],
 ['guides/cursor-rules-vs-agents-md-test','Check Cursor rules and AGENTS.md','See which files the terminal finds in a sample project.','documented_behavior_and_fixture',['guides/ai-coding-agent-rules-files-matrix','guides/codex-agents-md-guide','tools/claude-md-generator']],
 ['research/meta-muse-usage-by-task','Plan a week of Muse usage','Estimate a workload from your own meter readings.','user_inputs_only',['guides/what-is-meta-muse','guides/meta-ai-vs-meta-muse-personality']],
 ['tests/ai-pushback-calibration','Test when AI should agree','Try one true correction and one false one.','archive_and_protocol',['guides/stop-ai-sycophancy-make-ai-push-back','research/ai-sycophancy-vs-false-contrarianism-benchmark','tests/pushback-conflict-style']],
 ['research/ai-political-answers-explorer','Compare AI answers on politics','Read 17 models’ answers to the same question side by side.','archive_and_protocol',['research/ai-models-political-economic-views']]
].map(([key,label,summary,evidence,parents],index)=>{
 const [section,slug]=key.split('/');
 return {key,label,summary,evidence,parents,section,slug,number:index+1};
});
module.exports=items;
