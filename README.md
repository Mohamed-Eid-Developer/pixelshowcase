<div align="center">

# Pixel — Your Voice. Your Assistant. Your Intelligence.

A Python-powered desktop voice assistant designed to make everyday computer interactions feel more natural.

[![Python](https://img.shields.io/badge/Python-3.13-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![GUI](https://img.shields.io/badge/GUI-Tkinter-0B7285)](https://docs.python.org/3/library/tkinter.html)
[![Status](https://img.shields.io/badge/Project-In%20Development-blue)](#roadmap)
[![Platform](https://img.shields.io/badge/Platform-Windows-0078D4?logo=windows&logoColor=white)](https://www.microsoft.com/windows)

*Speak naturally. Get things done. Meet Pixel.*

</div>

---

## ✨ Overview

Pixel is a desktop voice assistant built with Python. It combines a graphical user interface, speech recognition, text-to-speech, and modular command services to support natural voice-based interactions.

The project is being developed in stages, starting with the desktop interface and core command handling, followed by voice integration and a future AI-powered layer.

> Project Status: The core desktop experience and basic voice interaction stages are implemented. Advanced AI capabilities are still in progress.

## 🖥️ Preview

<div align="center">

| Pixel Desktop Interface | Voice Interaction |
|:---:|:---:|
| ![Pixel Interface](assets/images/pixel-interface.png) | ![Pixel Voice](assets/images/pixel-voice.png) |
| *Illustrative Concept Mockup* | *Illustrative Concept Mockup* |

</div>

> Note: These images are illustrative concept mockups, not screenshots of the actual running application. Add your images to the assets/images/ folder and use the same filenames.

## 🚀 Current Features

- Desktop GUI: A graphical interface built with Tkinter.
- Voice Input: Convert spoken commands into text.
- Text-to-Speech: Provide spoken responses.
- Command Handling: Route supported commands to the appropriate service.
- Time & Date: Handle time- and date-related requests.
- Calculator: Perform mathematical calculations.
- Web Actions: Open requested websites.
- Modular Architecture: Keep assistant logic and services separated.

### Example Interactions

| User Request | Pixel Action |
|---|---|
| "What time is it?" | Returns the current time |
| "What's today's date?" | Returns the current date |
| "Calculate 25 + 10" | Calculates the expression |
| "Open Google" | Opens the requested website |

## 🧭 How Pixel Works

The following diagram illustrates the voice-command workflow.

flowchart TD
    U([User Speaks]) --> M[Microphone Input]
    M --> SR[Speech Recognition]
    SR -->|Recognized Text| AC[Assistant Core]
    AC --> CH[Command Handler]

    CH --> TS[Time Service]
    CH --> DS[Date Service]
    CH --> CS[Calculator Service]
    CH --> WS[Web Service]

    TS --> R[Response Text]
    DS --> R
    CS --> R
    WS --> R

    R --> TTS[Text-to-Speech]
    TTS --> O([Spoken Response])
    R --> GUI[Update Desktop Interface]
## 🏗️ System Architecture

Pixel follows a modular structure. The GUI handles user interaction, the assistant layer coordinates requests, and service modules perform specific tasks.

```mermaid
flowchart TB
    subgraph UI["Presentation Layer"]
        GUI["Tkinter GUI"]
    end

    subgraph CORE["Assistant Layer"]
        AS["Assistant Core"]
        CMD["Command Handler"]
    end

    subgraph SERVICES["Services Layer"]
        SPEECH["Speech Service"]
        TTS["TTS Service"]
        TIME["Time Service"]
        DATE["Date Service"]
        CALC["Calculator Service"]
        WEB["Web Service"]
        AI["AI Service - In Progress"]
    end

    USER([User]) --> GUI
    GUI <--> AS
    AS --> CMD
    GUI --> SPEECH
    CMD --> TIME
    CMD --> DATE
    CMD --> CALC
    CMD --> WEB
    AS --> TTS
    CMD -.->|Future AI Integration| AI
```
> Architecture Note: The AI Service is a planned/in-progress component, not a fully integrated AI engine.

## 📁 Project Structure
AI Voice Assistant/
│
├── assistant/
│   ├── __init__.py
│   ├── assistant.py
│   └── commands.py
│
├── services/
│   ├── __init__.py
│   ├── time_service.py
│   ├── date_service.py
│   ├── web_service.py
│   ├── calculator_service.py
│   ├── speech_service.py
│   ├── tts_service.py
│   └── ai_service.py
│
├── gui/
│   └── ...
│
├── .env
├── .gitignore
├── requirements.txt
└── main.py
| Component | Responsibility |
|---|---|
| main.py | Application entry point |
| assistant/assistant.py | Coordinates assistant behavior |
| assistant/commands.py | Handles supported commands |
| services/ | Contains service implementations |
| gui/ | Contains the desktop interface |
| requirements.txt | Lists Python dependencies |
| .env | Stores local environment variables |

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| Python | Main programming language |
| Tkinter | Desktop graphical interface |
| SpeechRecognition | Speech-to-text integration |
| PyAudio | Microphone/audio input support |
| Text-to-Speech | Spoken assistant responses |
| OOP | Organizing application components |
| Git & GitHub | Version control |
| VS Code | Development environment |

## ⚙️ Getting Started

### Prerequisites

- Windows desktop environment.
- Python 3.13.x.
- Git.
- A working microphone and audio output device.

### 1. Clone the Repository

git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
### 2. Create a Virtual Environment

py -3.13 -m venv .venv
### 3. Activate the Environment

Windows PowerShell:

.\.venv\Scripts\Activate.ps1
Windows CMD:

.venv\Scripts\activate.bat
### 4. Install Dependencies

python -m pip install --upgrade pip
pip install -r requirements.txt
### 5. Run Pixel

python main.py
## 🔐 Security & Configuration

- Keep API tokens and secrets inside your local .env file.
- Never commit .env to GitHub.
- Ensure .env is included in .gitignore.
- Never expose private credentials in source code.

Example .gitignore:

.venv/
.env
__pycache__/
*.py[cod]
## 🗺️ Roadmap

### Stage 1 — Core & GUI

- [x] Project structure and modular organization
- [x] Tkinter desktop interface
- [x] Assistant core
- [x] Basic command handling
- [x] Time, date, calculator, and web services

### Stage 2 — Voice Integration

- [x] Microphone input
- [x] Speech-to-text workflow
- [x] Text-to-speech responses
- [x] Listening state in the GUI
- [x] Voice interaction testing

### Stage 3 — AI Brain

- [ ] Select and integrate an AI provider
- [ ] Natural-language understanding
- [ ] More flexible conversational responses
- [ ] Tool/function calling
- [ ] Context and memory capabilities
- [ ] Error handling and performance improvements

## 🤝 Contributing

Suggestions, bug reports, and improvements are welcome.

1. Fork the repository.
2. Create a branch for your changes.
3. Keep changes focused and consistent with the project architecture.
4. Test the affected functionality.
5. Open a pull request describing your changes.

## 📌 Project Notes

Pixel is an evolving software development project.

Features shown in mockups, future plans, or architecture diagrams may not yet exist in the running application. Refer to the Current Features and Roadmap sections for implementation status.

---

<div align="center">

Pixel — Your voice, your assistant.

Made with Python.

</div>
