# Outrider

Version 1.1. Roleplay presets for SillyTavern, built for models you run yourself and tested on cloud models too.

Outrider makes three promises:

- **It never makes the model reread the chat.** Nothing before the chat changes from one reply to the next, so a local backend only reads your new message.
- **It never needs thinking.** Every rule is written for a model that answers straight away.
- **It stays small.** Small Outrider is about 930 tokens, and Heavy about 4,000.

## The presets

| Preset | Size | For |
|---|---|---|
| **Outrider** | about 930 tokens | Gemma 4 12B and other small and mid-size models, and any model at a short context (under 16K) |
| **Outrider Heavy** | about 4,000 tokens | Gemma 4 31B and its finetunes, and Gemma 4 26B-A4B, at 16K context or more. Also strong on cheaper cloud models such as DeepSeek |
| **Outrider Mistral** | same as Outrider | Mistral models and their finetunes (Cydonia, Magnum, and so on): Outrider at temperature 0.4 |

Outrider and Outrider Heavy each come for Text Completion (KoboldCpp, llama.cpp, and the like) and Chat Completion (cloud models, or a local OpenAI-compatible server). Outrider Mistral is Text Completion only.

Tested with Gemma 4 31B, 12B, and 26B-A4B, three Gemma 4 finetunes, and Mistral Small 3.2 24B on KoboldCpp at 16K context, and with DeepSeek, Mistral, and Claude models in the cloud. Every build was compared with 1.0 and with SillyTavern's own Neutral prompt in blind tests of whole chats.

## Install with Tack (recommended)

Tack is the companion extension. It adds the presets for you, sets up Text Completion for your model, and gives the story switches buttons.

1. In SillyTavern, open Extensions, then Install extension, and paste `https://github.com/Coz-rp/SillyTavern-Tack`.
2. Connect to your model as usual.
3. Open the Tack drawer. On Text Completion, click **Set up** under Setup. Tack reads the model's own chat template, picks the matching instruct and context templates, sets the context size your backend runs, adds the Outrider presets, and selects the one that fits the model. **Undo** puts back the settings Set up changed; the added presets stay in your lists. Tack remembers this for the model, so loading it again later sets it up again. On Chat Completion, Setup offers to add the Outrider presets instead (**Add them**).

If you already have Outrider 1.0, Setup offers **Update them**. That brings in the new text, switches, and reply checks, and keeps your toggles, sampler numbers, and anything you added to the presets.

Tack doesn't need Outrider either. With your own preset, click **Keep my preset** instead of Set up: Tack sets only the templates, the context size, and the reasoning template for the model, and adds nothing to your lists. Memory (with its Fresh start button for when replies get stuck in a rut), Scene, Swipes, Colors, and Speed work with any preset.

## Install without Tack

**Text Completion:** open Advanced Formatting (the **A** icon), click **Master Import**, and pick `Outrider (Text Completion).json`, `Outrider Heavy (Text Completion).json`, or `Outrider Mistral (Text Completion).json`. That brings in the system prompt and the sampler preset together. Pick the instruct and context templates your model's page names, or let SillyTavern derive them from the model. Say yes when SillyTavern asks to allow the preset's regex scripts: they run the reply checks and the sex-scene switch, and on Gemma 4 they clear the empty thinking tag SillyTavern's stock template lets the model write at the top of each reply.

**Chat Completion:** in the Chat Completion presets panel, import `Outrider (Chat Completion).json` or `Outrider Heavy (Chat Completion).json`, and allow its regex scripts.

**The story switches:** open Extensions, then Quick Reply, import `Outrider story switches (Quick Reply).json`, and add the Outrider set to your global sets. A **Story** button appears above the chat box. It shows what each switch is set to and lets you change it in two clicks.

## Story switches

These change how the story is written, the way the toggles in a Chat Completion preset do. Outrider, Outrider Mistral, and Outrider Heavy for Text Completion read them; Outrider Heavy for Chat Completion has its own toggles for view, tense, and length instead. With Tack they are buttons in the drawer. Without it, use the **Story** button from the Quick Reply set, or type the command in the chat box (`/setglobalvar key=outrider_long 1` turns one on, `/flushglobalvar outrider_long` turns it off). Both ways set the same switches, so Tack and the Story button always agree. Either way, a switch only changes the part of the prompt after the chat, so flipping one never makes the model reread anything.

| Switch | What it does |
|---|---|
| `outrider_short` / `outrider_long` | Replies of about 50 to 120 words, or about 250 to 450. The default is 100 to 200, matched to the moment. |
| `outrider_pov` | Fixes the view instead of following the story: second person, or third with `outrider_third`; present tense, or past with `outrider_past` |
| `outrider_thoughts` | Lets the reader into the other characters' heads |
| `outrider_plain` | Plain narration, with unspoken thoughts in *italics*, the house style of several finetunes |
| `outrider_colors` | Heavy Text Completion only: the model tags each speaker's lines with a color |

Tack's Colors gives each speaker's lines their own color on any preset, without asking the model for anything.

## What to know

- **Replies are plain roleplay.** Narration in italics, dialogue in quotes, and nothing else: no scene headers, trackers, or status boxes.
- **Explicit wording switches on when you do.** The explicit-prose rules are only sent once one of your last three messages is sexual. A story scene never sees them, which keeps characters from steering every scene toward sex.
- **Characters keep their pace.** A character the card says isn't ready stays that way until the story changes it, and a secret on the card stays kept until you uncover it.
- **Put lorebook entries after the character card,** not before it. Entries that land before the card make the model reread most of the prompt every turn.
- **Memory extensions work alongside it.** Summaryception, Memory Books, and SillyTavern's Summarize all work with Outrider. Tack's own Memory steps back when one of them is on.
- **It needs SillyTavern's current macro engine,** which is on by default.
- **No jailbreaks.** A model that refuses something will still refuse it.

Outrider is public domain. Take whatever's useful.
