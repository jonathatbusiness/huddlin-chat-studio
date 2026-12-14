# HuddLin

**Turn conversations into visual stories.**

**Live demo:** https://huddlin-chat-studio.vercel.app/

HuddLin is a visual conversation builder designed to transform
fictional workplace dialogues into professional, shareable artwork.

Create realistic corporate chat mockups through an intuitive
guided workflow, customize participants and project details,
arrange conversations, and export high-resolution images.

## Features

- **Guided creation workflow** — A three-step wizard for project
  configuration, conversation building, and artwork export.
- **Custom participants** — Configure up to four participants
  with names, professional roles, and personalized avatar colors.
- **Project customization** — Define project names and choose
  from a curated collection of project icons.
- **Conversation builder** — Create, edit, and organize incoming
  and outgoing messages.
- **Drag-and-drop editing** — Reorder messages and change their
  direction through an intuitive visual interface.
- **Automatic timestamps** — Generate chronological timestamps
  from a configurable starting date and time.
- **Typing indicators** — Simulate a participant composing
  a message.
- **Adaptive layout** — Automatically adjust typography and
  spacing according to available artwork capacity.
- **Live capacity monitoring** — Identify layout constraints
  before exporting.
- **Responsive preview** — Review the complete artwork
  without compromising its original resolution.
- **High-resolution PNG export** — Download artwork at
  exactly 1080 × 1080 pixels.
- **Local draft persistence** — Resume your work without
  requiring an account or external storage.

## Use Cases

HuddLin is designed for professionals who communicate ideas
through contextual conversations and visual storytelling.

- LinkedIn and professional social media content
- Business analysis scenarios
- Corporate training materials
- Instructional design
- Business process demonstrations
- Workplace communication examples
- Educational content
- Presentation illustrations
- Professional portfolio case studies

## Technology Stack

| Technology   | Purpose                           |
| ------------ | --------------------------------- |
| React        | Component-based user interface    |
| TypeScript   | Type-safe application development |
| Vite         | Development and build tooling     |
| CSS Modules  | Modular component styling         |
| Lucide React | Interface and project icons       |
| dnd-kit      | Drag-and-drop interactions        |
| SVG          | Vector-based artwork rendering    |
| Canvas API   | High-resolution PNG generation    |
| LocalStorage | Local draft persistence           |

## Getting Started

### Installation

```bash
git clone https://github.com/jonathatbusiness/huddlin-chat-studio.git
cd huddlin-chat-studio
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## How It Works

### 1. Project & Participants

Configure the project name, project icon, conversation date,
starting time, and participants.

### 2. Build Conversation

Create the dialogue, arrange messages chronologically,
define their direction, and optionally enable a typing indicator.

The adaptive rendering engine monitors available artwork space
and adjusts the layout within predefined readability thresholds.

### 3. Preview & Export

Review the final conversation artwork and download a
high-resolution PNG image ready to share.

## Architecture

HuddLin follows a modular, feature-based architecture,
separating conversation authoring, state management,
layout calculation, artwork rendering, and image export.

The application uses a shared SVG rendering pipeline to
maintain visual consistency between the preview and the
exported image.

## Privacy

HuddLin runs entirely in the browser.

Conversation content and draft data are stored locally.
No backend, authentication, or external processing
service is required.

## Responsible Use

HuddLin is intended for fictional conversations,
illustrative scenarios, educational materials, and
creative visual storytelling.

The application is not affiliated with Microsoft Teams
or any other corporate communication platform.

Generated artwork should not be presented as an authentic
record of real conversations.

## Author

**Jonatha Teixeira**

Built at the intersection of Business Analysis,
User Experience, Visual Design, and Software Development.

---

**HuddLin — Turn conversations into visual stories.**
