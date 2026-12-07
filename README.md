# ATOMIX AI

**A real-time voice AI assistant for your computer.**  
By Hishan Khan

ATOMIX AI hears you, sees your screen, and operates your Windows, macOS, or Linux machine by voice. It runs locally on your computer, uses your own free Gemini API key, and keeps your memory and settings on your device.

<p>
  <a href="https://khanhishan70-stack.github.io/atomix-ai/"><strong>Download ATOMIX AI</strong></a>
  &nbsp;|&nbsp;
  <a href="https://khanhishan70-stack.github.io/atomix-ai/">Website</a>
  &nbsp;|&nbsp;
  <a href="https://github.com/khanhishan70-stack">Creator</a>
</p>

---

## What ATOMIX AI does

- Real-time voice conversation (Gemini Live)
- Can see your screen or camera when you ask
- Controls apps, files, the browser, the desktop, and system settings by voice
- Remembers useful context locally across sessions
- Background tasks and routines (reminders, briefings, scheduled work)
- Local-first design: no ATOMIX account and no telemetry
- Mandatory update gate: when a new version is released, old builds must download the latest ZIP
- Azan system is off by default for new installs

---

## My system (requirements)

| Requirement | Details |
|---|---|
| Operating system | Windows 10/11, macOS, or Linux |
| Python | 3.11, 3.12, or 3.13 recommended |
| Microphone | Required for voice |
| Speakers / headphones | Required for voice replies |
| Gemini API key | Your own free key from Google AI Studio (required for Gemini mode) |
| Internet | Needed for Gemini and web features |

**Linux note:** Full desktop control works best on X11. On Wayland, some screen, typing, and click controls are limited by the OS.  
**macOS note:** Grant Accessibility and Screen Recording permissions for full computer control.

---

## Download and run

1. Download the latest ZIP from the website: https://khanhishan70-stack.github.io/atomix-ai/
2. Extract `ATOMIX-AI.zip`.
3. Install dependencies:

```bash
python setup.py
```

4. Run ATOMIX AI:

```bash
python main.py
```

On Windows you can also use `Run ATOMIX AI.bat` after setup.

On first launch, ATOMIX AI asks for your own Gemini API key. The key is saved locally in `config/api_keys.json` on your computer.

---

## Get your free Gemini API key

1. Open https://aistudio.google.com/apikey
2. Sign in with your Google account.
3. Create an API key.
4. Paste it into ATOMIX AI on first launch.

Your key is used by your own app on your own machine. Do not share it.

---

## Updates

ATOMIX AI checks the official release manifest on startup. If a newer build is available, the app shows an **UPDATE REQUIRED** screen and gives you the latest download link. Download the newest ZIP and run that build.

Auto updates come every day when new releases are published.

---

## Privacy and security

- No shared or bundled API key is included in the public download.
- Your API key and local memory stay on your machine.
- `config/api_keys.json`, memory files, logs, and personal runtime data are not meant to be published.
- Changing your API key does not erase your local memory.

---

## YouTube channels

- **ATOMIX AI** — add your channel link here
- **Original Mark LVII project** by FatihMakes — https://www.youtube.com/@FatihMakes

---

## Credits

ATOMIX AI is based on the Mark LVII project by FatihMakes. ATOMIX AI branding, the download site, the update gate, and the public release packaging are maintained by Hishan Khan.

---

## License

Personal and non-commercial use only unless the repository license states otherwise. See `LICENSE`.

---

## Maintainer notes

The public download is built from the source tree with:

```bash
python website/build_release.py
```

That writes `website/download/ATOMIX-AI.zip` and `website/download/release.json`. The builder refuses to publish real-looking API keys, excludes `config/api_keys.json`, personal memory, logs, reports, virtual environments, and `__pycache__`, then reads the finished ZIP back to confirm nothing sensitive slipped in.

The release contains **no default, shared, or bundled API key**. Every user enters their own free Gemini key on first launch, or chooses a fully local engine that needs none. Keep it that way.
