# Outrider

Version v2. Roleplay presets for SillyTavern, built for models you run yourself and tested on cloud models too.

How Outrider is built:

- **Nothing before the chat changes from turn to turn,** so your local backend only reads your new message instead of reprocessing the whole conversation.
- **No thinking mode required.** Every rule is written for models that answer right away.
- **Compact size.** Small Outrider is about 930 tokens, and Heavy is about 4,000.

## The presets

| Preset | Size | For |
|---|---|---|
| **Outrider** | about 930 tokens | Gemma 4 12B and other small and mid-size models, plus any model at a short context (under 16K) |
| **Outrider Heavy** | about 4,000 tokens | Gemma 4 31B and its finetunes, and Gemma 4 26B-A4B, at 16K context or more. Also works well on cheaper cloud models such as DeepSeek |
| **Outrider Mistral** | same as Outrider | Mistral models and their finetunes (Cydonia, Magnum, and so on): Outrider at temperature 0.4 |

Outrider and Outrider Heavy each come for Text Completion (KoboldCpp, llama.cpp, and similar backends) and Chat Completion (cloud models or a local OpenAI-compatible server). Outrider Mistral is Text Completion only.

Tested with Gemma 4 31B, 12B, and 26B-A4B, three Gemma 4 finetunes, and Mistral Small 3.2 24B on KoboldCpp at 16K context, plus DeepSeek, Mistral, and Claude models in the cloud. Each build was compared against v1 and against SillyTavern's Neutral prompt in blind tests of full chats.

## Install with Tack (recommended)

Tack is the companion extension that adds the presets for you, configures Text Completion for whichever model you loaded, and puts the story switches on buttons in the drawer.

1. In SillyTavern, open Extensions, then Install extension, and paste `https://github.com/Coz-rp/SillyTavern-Tack`.
2. Connect to your model as usual.
3. Open the Tack drawer. On Text Completion, click **Set up** under Setup. Tack reads the model's chat template, picks matching instruct and context templates, matches the context size to your backend, adds the Outrider presets, and selects the one that fits. **Undo** restores what Set up changed while keeping the presets in your lists. Tack remembers each model so loading it later applies the same setup. On Chat Completion, Setup offers to add the Outrider presets (**Add them**).

If you are coming from Outrider v1, Setup offers **Update them**. That pulls in the updated text, switches, and reply checks while keeping your toggles, sampler numbers, and anything you added yourself.

You can also use Tack with your own preset. Click **Keep my preset** instead of Set up so Tack only configures the templates, context size, and reasoning template without adding anything to your lists. Memory (including Fresh start for stuck chats), Scene, Swipes, Colors, and Speed all work with any preset.

## Install without Tack

**Text Completion:** open Advanced Formatting (the **A** icon), click **Master Import**, and pick `Outrider (Text Completion).json`, `Outrider Heavy (Text Completion).json`, or `Outrider Mistral (Text Completion).json`. That imports both the system prompt and sampler preset together. Choose the instruct and context templates listed for your model, or let SillyTavern derive them from the model. Allow the bundled regex scripts when prompted because they run the reply checks, the explicit-scene switch, and the cleanup for the empty thinking tag that SillyTavern's stock Gemma 4 template lets the model emit at the start of replies.

**Chat Completion:** in the Chat Completion presets panel, import `Outrider (Chat Completion).json` or `Outrider Heavy (Chat Completion).json`, and allow its regex scripts.

**Story switches:** open Extensions, then Quick Reply, import `Outrider story switches (Quick Reply).json`, and add the Outrider set to your global sets. A **Story** button appears above the chat box so you can see and change each switch in two clicks.

## Story switches

These work like toggles in a Chat Completion preset. Outrider, Outrider Mistral, and Outrider Heavy for Text Completion read them, while Outrider Heavy for Chat Completion uses its own toggles for view, tense, and length. With Tack they show up as buttons in the drawer, and without Tack you can use the Quick Reply **Story** button or run `/setglobalvar key=outrider_long 1` to turn one on (`/flushglobalvar outrider_long` turns it off). Both methods control the exact same variables, and because every switch lives after the chat history, changing one does not force the backend to reread your conversation.

| Switch | What it does |
|---|---|
| `outrider_short` / `outrider_long` | Replies of about 50 to 120 words, or about 250 to 450. The default is 100 to 200, matched to the moment. |
| `outrider_pov` | Fixes the view instead of following the story: second person, or third with `outrider_third`; present tense, or past with `outrider_past` |
| `outrider_thoughts` | Lets the reader into the other characters' heads |
| `outrider_plain` | Plain narration, with unspoken thoughts in *italics* |
| `outrider_colors` | Heavy Text Completion only: tags each speaker's lines with a color |

Tack's Colors feature assigns each speaker a color on any preset without asking the model to emit tags.

## What to know

- **Replies stay plain roleplay,** with narration in italics and dialogue in quotes, without scene headers, trackers, or status boxes.
- **Explicit wording only turns on once one of your last three messages is sexual,** so ordinary story scenes never see those instructions and stay on topic.
- **Characters keep their own pace.** A character who is hesitant on the card stays that way until the story changes their mind, and secrets stay hidden until you uncover them.
- **Put lorebook entries after the character card** rather than before it, since entries above the card cause the backend to reread most of the prompt every turn.
- **Memory extensions work alongside Outrider.** Summaryception, Memory Books, and SillyTavern's Summarize are all compatible, and Tack's own Memory steps aside when one of them is active.
- **Requires SillyTavern's current macro engine,** which is enabled by default.
- **There are no jailbreaks.** A model that refuses something will still refuse it, so use finetunes if you want fewer refusals.

Outrider is public domain. Take whatever is useful.
