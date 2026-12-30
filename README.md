<div align="center">

# 📸 Photora

### *Capture Moments. Understand Your Rights.*

**Global Public Photography Legal Awareness Web & Android Application**

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.4.6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Android APK](https://img.shields.io/badge/Android-APK%20v1.0.2-10B981?style=for-the-badge&logo=android&logoColor=white)](./apk/photora-1.0.0.apk)
[![License: Educational](https://img.shields.io/badge/Purpose-Educational%20Awareness-8B5CF6?style=for-the-badge)](./README.md)
[![Offline Ready](https://img.shields.io/badge/Storage-Offline%20localStorage-3B82F6?style=for-the-badge)](./README.md)

</div>

---

## Table of Contents

1. [Project Title](#1-project-title)
2. [App Name and APK File Name](#2-app-name-and-apk-file-name)
3. [Tagline](#3-tagline)
4. [Project Overview](#4-project-overview)
5. [Problem Statement](#5-problem-statement)
6. [Proposed Solution](#6-proposed-solution)
7. [Project Objectives](#7-project-objectives)
8. [Key Features](#8-key-features)
9. [Target End Users](#9-target-end-users)
10. [User Roles and Use Cases](#10-user-roles-and-use-cases)
11. [Useful UI Layouts](#11-useful-ui-layouts)
12. [Technical Architecture](#12-technical-architecture)
13. [Technical Flow](#13-technical-flow)
14. [Technologies Used](#14-technologies-used)
15. [Project Folder Structure](#15-project-folder-structure)
16. [Installation and Setup Instructions](#16-installation-and-setup-instructions)
17. [How to Run the Application](#17-how-to-run-the-application)
18. [APK Build and Installation Instructions](#18-apk-build-and-installation-instructions)
19. [Testing and Validation](#19-testing-and-validation)
20. [Future Enhancements](#20-future-enhancements)
21. [Project Benefits and Conclusion](#21-project-benefits-and-conclusion)

---

## 1. Project Title

**Photora – Public Photography Legal Awareness**

| Attribute | Details |
| :--- | :--- |
| **Project Title** | Photora |
| **Domain** | Legal Awareness |
| **Category** | Public Photography Awareness |
| **Repository** | [github.com/rithika25bscit-cyber/mock](https://github.com/rithika25bscit-cyber/mock.git) |
| **Branch** | `photora` |
| **Amount Paid** | Not specified |

---

## 2. App Name and APK File Name

| Field | Value |
| :--- | :--- |
| **Application Name** | Photora |
| **Android Package Name** | `com.photora.app` |
| **APK File Name** | `photora-1.0.0.apk` |
| **APK Repository Path** | `apk/photora-1.0.0.apk` |
| **APK Version** | `1.0.2` (`versionCode 4`) |
| **APK Size** | `156.9 KB` |
| **Supported Android Versions** | Android 7.0+ (`minSdkVersion 24`, `targetSdkVersion 34`) |
| **Signing Status** | Debug-signed and verified with `apksigner` (`v2` & `v3` schemes) |

---

## 3. Tagline

> **"Capture Moments. Understand Your Rights."**

*(In-app splash screen also displays: "Capture Free. Know the Law.")*

---

## 4. Project Overview

**Photora** is a colourful, mobile-friendly, offline-capable legal awareness application designed to educate photographers, citizens, travelers, students, and creators about **public photography laws, privacy etiquette, consent, sensitive locations, and model releases** across the world.

Built with **React 18 + Vite 6** and packaged into a standalone **Android WebView APK** (`com.photora.app`), Photora turns complex photography rules into bite-sized country guides, real-life scenarios, interactive games, quizzes, progress tracking, achievements, and printable pocket reference cards—all stored privately in the user's device via `localStorage`.

> **Educational Notice:** Photora promotes global public photography awareness and respectful conduct. It does **not** constitute formal legal advice; laws change and vary by city, country, and venue.

---

## 5. Problem Statement

Lack of accessible awareness about public photography rules may lead to:

- Confusion over what is allowed on public streets versus private property.
- Misunderstandings with security personnel, venue staff, or members of the public.
- Accidental privacy violations in sensitive locations such as airports, hospitals, or residential windows.
- Poor decisions regarding photographing children, accidents, or commercial advertisements without consent.
- Limited offline access to quick legal references while traveling.

---

## 6. Proposed Solution

**Photora** provides clear educational content about public photography awareness, topic-specific explanations, practical examples, interactive knowledge testing, and concise legal references to help users understand their rights and responsibilities.

Specifically, the application offers:
- **16 country guides** grouped into **7 region filters** with plain-English summaries.
- **Topic-wise rules** covering privacy, consent, drones, police/security, and **3 dedicated sensitive zones** (airports, hospitals, restricted sites).
- **15 real-life situations** and an interactive **Scenario Checker** for instant situational guidance.
- **3 interactive knowledge-testing modes**: *Legal or Illegal* card game, *What Would You Do?* story game, and an explained *10-Question Quiz*.
- **14 official legal reference links** across **5 categories** plus a printable **Pocket Rights Card**.
- **Progress Tracker**, **10 achievement badges**, **6 claimable rewards**, **User Profile with Settings**, and a **Safe & Lawful Help & Guidance** hub.

---

## 7. Project Objectives

1. **Educate clearly:** Present global public photography concepts in plain, accessible English.
2. **Encourage respect and privacy:** Highlight consent, child safety, medical privacy, and sensitive-zone restrictions.
3. **Reinforce learning interactively:** Engage users through quizzes, rapid-fire games, myth-busting cards, and XP rewards.
4. **Support real-world decisions:** Provide calm de-escalation steps, polite response scripts, and printable pocket cards.
5. **Ensure accessibility & privacy:** Deliver a responsive dark/light interface that works offline with client-side storage (`localStorage`).
6. **Provide mobile portability:** Package the complete app into a lightweight, self-contained, installable Android APK.

---

## 8. Key Features

All features below are **implemented and verified** in the actual source code (`Source-Code/photora/src/`):

| Feature Module | Source File | Implemented Capabilities |
| :--- | :--- | :--- |
| **Animated Splash Screen** | `SplashScreen.jsx` | Rotating aperture SVG intro with ambient gradient orbs, progress bar, and skip button. |
| **Auth Gate (Login / Sign Up / Guest)** | `AuthGate.jsx` | Local user registration, password strength meter, login, "remember me" session, and Guest mode with role/country selection. |
| **Smart Home Dashboard** | `HomeView.jsx` | Personalized welcome hero, instant search across countries/places/situations/zones/tips with suggested topic chips, 6 category cards, daily rotating legal tip (8 tips) with share/copy, quick mini-quiz, profile summary, and spotlight countries. |
| **World Atlas & Easy Place Rules** | `AtlasView.jsx`, `CountryModal.jsx` | 16 country guides across 7 region filters, status badges (`Open`, `Moderate`, `Strict`), detail modal, copyable law summary, offline bookmarking, and 8 easy place rules. |
| **Know Your Rights & Sensitive Zones** | `RightsView.jsx` | Dedicated rules for Airports, Hospitals, and Restricted Areas (3 zones), 6 core photography rights, 4 calm confrontation steps, and an interactive **10-item Myths vs. Facts** challenge (+10 XP per correct answer). |
| **Real-Life Situations & Checker** | `ScenarioView.jsx` | Searchable/filterable library of **15 real-life situations** (`Allowed`, `Caution`, `Avoid`) plus an interactive 3-step **Scenario Checker** (place + subject + usage purpose). |
| **Quiz & Game Arena** | `QuizView.jsx`, `LegalGame.jsx`, `WhatWouldYouDoGame.jsx` | **3 modes:** *Legal or Illegal* (12-card arcade game with lives, streak multiplier, best score), *What Would You Do?* (8 story scenarios with wisdom scoring), and *10-Question Quiz* (drawn from 12 questions) with answer explanations, XP, and score sharing. |
| **Progress Tracker** | `ProgressView.jsx`, `lessons.js` | 8-lesson interactive checklist with completion toggle & one-time XP award, overall completion bar, badge progress preview, and filterable **Quiz & Game History** log (up to 50 recent runs) with accuracy bars and clear history option. |
| **Release Form & Etiquette Scripts** | `ReleaseView.jsx` | Model release form generator/copy tool and **4 polite etiquette scripts** for respectful communication. |
| **Legal Library & Pocket Card** | `SavedView.jsx` | **14 official legal reference links** across **5 categories** (searchable, copyable citations) plus offline **Saved Countries** and a printable **Pocket Rights Card**. |
| **Achievements, Badges & Rewards** | `AchievementsPanel.jsx`, `achievements.js` | **10 tiered badges** (`Bronze`, `Silver`, `Gold`, `Diamond`), **6 claimable rewards** (bonus XP crates, animated avatar frames, profile titles), shimmer/float/confetti burst animations, and live unlock celebration banner. |
| **User Profile & Settings** | `ProfileView.jsx` | Inline editable display name, role, and home country; equippable avatar frames/titles; **Dark Mode** toggle; celebration animations toggle; notification toggles (badge alerts, daily tip reminder with time picker, quiz nudges); browser notification request & test alert; replay splash & sign out. |
| **Safe & Lawful Help & Guidance** | `HelpView.jsx` | 4 safe photography pillars, 4-step calm guidance if stopped, copyable polite script & 6-item safety checklist, quick feature guide linking all 8 tools, searchable **8-question FAQ** accordion, and educational/legal-aid notice. |

### Implemented Content Counts (Verified from Source)

| Dataset (`src/data/`) | Count |
| :--- | :---: |
| Country Guides (`COUNTRIES`) | **16** |
| Region Filters (`REGIONS`) | **7** |
| Official Legal References (`LEGAL_LIBRARY`) | **14** |
| Library Categories (`LIBRARY_CATEGORIES`) | **5** |
| Real-Life Situations (`REAL_LIFE_SITUATIONS`) | **15** |
| Core Rights (`KNOW_YOUR_RIGHTS`) | **6** |
| Calm Confrontation Steps (`CALM_STEPS`) | **4** |
| Interactive Myths vs. Facts (`MYTHS_FACTS`) | **10** |
| Sensitive Zones (`SENSITIVE_ZONES`) | **3** |
| Easy Place Rules (`PLACE_RULES`) | **8** |
| Daily Legal Tips (`DAILY_TIPS`) | **8** |
| Etiquette Scripts (`ETIQUETTE_SCRIPTS`) | **4** |
| Quiz Question Bank (`QUIZ_QUESTIONS`) | **12** |
| Legal or Illegal Cards (`GAME_CARDS`) | **12** |
| What Would You Do? Stories (`STORIES`) | **8** |
| Structured Lessons (`LESSONS`) | **8** |
| Achievement Badges (`ACHIEVEMENTS`) | **10** |
| Claimable Rewards (`REWARDS`) | **6** |
| Help FAQs (`FAQS`) | **8** |

---

## 9. Target End Users

- **Citizens:** Everyday people wanting to understand privacy and photography rights in public spaces.
- **Photographers:** Street, travel, documentary, and event photographers seeking quick country rules and etiquette.
- **Customers & Venue Visitors:** Individuals visiting malls, cafés, museums, airports, and hospitals who want clear expectations.
- **Students & Learners:** Beginners exploring legal awareness through structured lessons, myths vs. facts, and quizzes.
- **Content Creators & Journalists:** Social media creators needing guidance on consent, copyright, commercial use, and model releases.
- **Anyone Interested in Public Photography Awareness:** Travelers preparing offline pocket rights cards before visiting new countries.

---

## 10. User Roles and Use Cases

Photora supports both **registered local accounts** and **Guest mode** (stored locally on-device):

| User Role | Primary Use Cases |
| :--- | :--- |
| **Guest Explorer** | Explore the app immediately without creating an account; choose role (`Street Photographer`, `Traveler`, `Student / Learner`, `Journalist`) and home country. |
| **Registered Member** | Create a local profile, persist session across reloads, customize display name/role/country, earn badges/titles/frames, and manage settings & notifications. |
| **Street Photographer** | Check public vs. private space rules, review polite scripts, and save local country cards offline. |
| **Traveler** | Filter the 16-country World Atlas, check airport/hospital rules, and print or bookmark a Pocket Rights Card. |
| **Student / Learner** | Complete the 8-lesson Progress Tracker checklist, play all 3 quiz/game modes, and track accuracy history. |
| **Content Creator / Journalist** | Check commercial usage rules in the Scenario Checker, generate model release text, and cite official legal portals. |

---

## 11. Useful UI Layouts

Photora uses a modern **Black / Blue / Purple / Green glassmorphism** theme with full **Dark Mode** and **Light Mode** support, responsive **desktop top-pill navigation**, and a **horizontally scrollable mobile bottom navigation bar**.

| Screen / Layout | Tab / Route | Description |
| :--- | :--- | :--- |
| **Splash & Auth Screen** | Startup | Animated shutter intro followed by Login, Sign Up, and Guest access tabs. |
| **Home Dashboard** | `Home` | Hero greeting, instant smart search, topic chips, 6 category cards, daily legal tip carousel, quick mini-quiz, profile card, and spotlight countries. |
| **World Atlas & Detail Modal** | `Atlas` | Region filters, search bar, colour-coded country cards, Easy Place Rules switcher, and full detail modal with copy/bookmark actions. |
| **Know Your Rights Page** | `Rights` | Sensitive Zones filter (`Airports`, `Hospitals`, `Restricted`), 6 core rights cards, 4 calm steps, and interactive Myths vs. Facts grid. |
| **Situations & Checker** | `Check` | Switcher between 15 filterable real-life situations and the interactive 3-step Scenario Checker with verdict banner. |
| **Quiz & Game Arena** | `Quiz` | Switcher for *Legal or Illegal*, *What Would You Do?*, and *10-Question Quiz* with live HUD, feedback boxes, badges sidebar, and full answer-explanation review. |
| **Progress Tracker** | `Progress` | Completion overview, next-badge bar, filterable 8-lesson checklist, and quiz/game history list with accuracy bars. |
| **Release & Scripts** | `Release` | Model release builder/preview and copyable polite etiquette scripts. |
| **Legal Library & Pocket Card** | `Saved` | Searchable official legal portals (14 references) plus offline saved countries and printable Pocket Rights Card. |
| **Profile, Badges & Settings** | `Profile` | Editable profile hero with equippable avatar frames/titles, Rewards Vault with confetti animations, 10-badge grid, dark mode toggle, and notification controls. |
| **Help & Guidance** | `Help` | 4 safe photography pillars, calm de-escalation steps, copyable polite script & checklist, quick feature guide, searchable FAQ accordion, and legal notice. |

> **Screenshots:** The folder `assets/screenshots/` currently contains only `.gitkeep` (no screenshot images are committed yet). Add screenshots there to embed them directly in this section.

---

## 12. Technical Architecture

Photora follows a **client-side Single-Page Application (SPA)** architecture packaged inside a **lightweight native Android WebView wrapper**. All application data, state, user profiles, lessons, quiz history, and settings persist locally via `localStorage` with zero external backend required.

```mermaid
flowchart TD
    subgraph Client["Android Device / Web Browser"]
        direction TB
        WV["Native Android Wrapper (MainActivity.java)<br/>Loads file:///android_asset/www/index.html"]
        UI["React 18 SPA (App.jsx)<br/>10 Navigation Tabs + Modals + Celebration Banner"]
        Data["Static Educational Datasets<br/>laws.js | lessons.js | achievements.js"]
        Store["Local Persistence (localStorage)<br/>Theme, Session, Saved IDs, XP, Lessons, Quiz History, Settings, Rewards"]
        Styles["CSS3 Design System (index.css)<br/>Dark/Light Glassmorphism & Keyframe Animations"]
    end

    subgraph Build["Build & Packaging Pipeline"]
        Vite["Vite 6 Bundler<br/>npx vite build --base=./"]
        PS["Android Packager (build-apk.ps1)<br/>Inlines CSS/JS + aapt2 + javac + d8 + zipalign + apksigner"]
        APK["Signed Installable APK<br/>apk/photora-1.0.0.apk"]
    end

    UI --> Data
    UI <--> Store
    UI --> Styles
    WV --> UI
    Vite --> PS
    PS --> APK
    APK -.-> WV
```

### Key `localStorage` Persistence Keys

| Key | Purpose |
| :--- | :--- |
| `photora_theme` | Stores `'dark'` or `'light'` mode preference. |
| `photora_users` | Local registered accounts list. |
| `photora_session` | Active remembered user profile, avatar frame, and equipped title. |
| `photora_saved` | Array of bookmarked country IDs (defaults to `["usa", "india"]`). |
| `photora_xp` | Cumulative Awareness XP total. |
| `photora_completed_lessons` | IDs of lessons checked off in the Progress Tracker. |
| `photora_awarded_lessons` | Tracks lessons that have already granted one-time XP. |
| `photora_quiz_history` | Up to 50 most recent quiz/game runs (mode, score, accuracy, XP, timestamp). |
| `photora_game_best` | Best score in the *Legal or Illegal* game. |
| `photora_settings` | Notification toggles, reminder time, and animation preference. |
| `photora_claimed_rewards` | IDs of claimed rewards in the Rewards Vault. |
| `photora_notified_badges` | Tracks badges that have already triggered unlock notifications & bonuses. |

---

## 13. Technical Flow

### A. User Navigation Flow

```mermaid
flowchart LR
    Splash["Animated Splash Screen"] --> Auth["Auth Gate<br/>(Login / Sign Up / Guest)"]
    Auth --> Home["Home Dashboard"]
    Home --> Atlas["World Atlas & Modal"]
    Home --> Rights["Rights & Sensitive Zones"]
    Home --> Check["Situations & Checker"]
    Home --> Quiz["Quiz & Game Arena"]
    Home --> Progress["Progress Tracker"]
    Home --> Release["Release & Scripts"]
    Home --> Saved["Legal Library & Pocket Card"]
    Home --> Profile["Profile, Badges & Settings"]
    Home --> Help["Help & Guidance"]
```

### B. Educational Content & Knowledge-Testing Flow

```mermaid
flowchart TD
    Start["User Opens Topic or Lesson"] --> Learn["Read Guide, Rules & Real-Life Examples"]
    Learn --> Mark["Mark Lesson Complete in Progress Tracker"]
    Learn --> Test["Launch Knowledge Test<br/>(Legal or Illegal / What Would You Do? / 10-Q Quiz / Myths vs Facts)"]
    Mark --> XP["Award XP & Update Completion %"]
    Test --> Review["View Instant Explanations & Accuracy Score"]
    Review --> Log["Save Run to Quiz History (localStorage)"]
    Log --> XP
    XP --> Unlock{"Badge or Reward Eligible?"}
    Unlock -- "Yes" --> Celebrate["Trigger Celebration Banner & Confetti"]
    Celebrate --> Claim["Claim XP Crate, Frame, or Title in Profile"]
    Unlock -- "No" --> Ref["Bookmark Country or Open Legal Library"]
```

---

## 14. Technologies Used

> **Note:** Although template documentation (`apk/README.md`) references Flutter/Dart, **this Photora project is built with React 18, Vite 6, Lucide React, CSS3, and a native Java Android WebView wrapper**—not Flutter/Dart.

| Layer | Technology | Version / Details |
| :--- | :--- | :--- |
| **UI Framework** | React & React DOM | `^18.3.1` |
| **Build Tool** | Vite | `^6.0.5` (built with `v6.4.6`) |
| **React Plugin** | `@vitejs/plugin-react` | `^4.3.4` |
| **Icons** | `lucide-react` | `^0.468.0` |
| **Styling** | Vanilla CSS3 | Glassmorphism, CSS Variables, Responsive Grid/Flex, Animations |
| **Client Storage** | Web Storage API | `localStorage` (with in-memory fallback in Android APK) |
| **Runtime (Dev/Build)** | Node.js / npm | `v26.15.0` / `11.21.3` |
| **Android Wrapper** | Java + Android WebView | `MainActivity.java` (single-file `file:///android_asset/www/index.html`) |
| **Android Toolchain** | JDK / SDK / Build-Tools | JDK `21.0.13.1+2`, `android-37`, Build-Tools `36.0.0` (`aapt2`, `d8`, `zipalign`, `apksigner`) |
| **APK Build Script** | PowerShell | `Source-Code/photora-android/build-apk.ps1` |

---

## 15. Project Folder Structure

```text
Common-Template/
├── .gitignore
├── CHANGELOG.md
├── PROMPT.md
├── README.md                              # Complete project documentation (this file)
├── opencode.json
├── apk/
│   ├── README.md
│   ├── photora-1.0.0.apk                  # Signed, installable Android APK (156.9 KB)
│   └── photora-1.0.0.apk.idsig
├── assets/
│   ├── README.md
│   └── screenshots/
│       └── .gitkeep
└── Source-Code/
    ├── README.md
    ├── photora/                           # React 18 + Vite 6 Web Application
    │   ├── .gitignore
    │   ├── README.md
    │   ├── index.html
    │   ├── package.json
    │   ├── package-lock.json
    │   ├── vite.config.js
    │   └── src/
    │       ├── App.jsx                    # Main shell, routing, state & celebrations
    │       ├── index.css                  # Complete theme, glassmorphism & animations
    │       ├── main.jsx                   # React DOM root mount
    │       ├── components/
    │       │   ├── AchievementsPanel.jsx  # Badges grid & animated Rewards Vault
    │       │   ├── AtlasView.jsx          # World Atlas & Easy Place Rules
    │       │   ├── AuthGate.jsx           # Login, Sign Up & Guest access
    │       │   ├── CountryModal.jsx       # Detailed country law modal
    │       │   ├── HelpView.jsx           # Safe & lawful Help, scripts & FAQs
    │       │   ├── HomeView.jsx           # Dashboard, smart search & daily tip
    │       │   ├── LegalGame.jsx          # Legal or Illegal arcade game
    │       │   ├── Logo.jsx               # Custom SVG Photora camera logo
    │       │   ├── ProfileView.jsx        # User profile, dark mode & notifications
    │       │   ├── ProgressView.jsx       # Completed lessons & quiz history
    │       │   ├── QuizView.jsx           # Quiz Arena & 10-question explained quiz
    │       │   ├── ReleaseView.jsx        # Model release builder & scripts
    │       │   ├── RightsView.jsx         # Core rights, sensitive zones & myths
    │       │   ├── SavedView.jsx          # Legal Library & Pocket Rights Card
    │       │   ├── ScenarioView.jsx       # 15 situations & interactive checker
    │       │   ├── SplashScreen.jsx       # Animated intro splash overlay
    │       │   └── WhatWouldYouDoGame.jsx # Story-based ethical decision game
    │       └── data/
    │           ├── achievements.js        # 10 badges & 6 rewards definitions
    │           ├── laws.js                # Countries, rights, zones, tips, library & quiz
    │           └── lessons.js             # 8 structured learning lessons
    └── photora-android/                   # Native Android WebView APK Wrapper
        ├── AndroidManifest.xml
        ├── build-apk.ps1                  # Automated build, inline, align & sign script
        ├── res/
        │   ├── drawable/ic_launcher.xml
        │   ├── mipmap-mdpi/ic_launcher.png
        │   ├── mipmap-hdpi/ic_launcher.png
        │   ├── mipmap-xhdpi/ic_launcher.png
        │   ├── mipmap-xxhdpi/ic_launcher.png
        │   ├── mipmap-xxxhdpi/ic_launcher.png
        │   └── values/
        │       ├── strings.xml
        │       └── styles.xml
        └── src/com/photora/app/
            └── MainActivity.java          # WebView host with safe offline loading
```

---

## 16. Installation and Setup Instructions

### Prerequisites

- **Node.js** (tested with `v26.15.0`) and **npm** (`11.21.3`)
- **Git** (to clone the repository)
- *(Optional, for rebuilding the Android APK)* **JDK 21**, **Android SDK** (`android-37`), and **Build-Tools `36.0.0`**

### Clone and Install Dependencies

```powershell
git clone -b photora https://github.com/rithika25bscit-cyber/mock.git
cd mock/Source-Code/photora
npm install
```

---

## 17. How to Run the Application

### Development Mode

```powershell
cd Source-Code/photora
npm run dev
```

Vite opens on `http://localhost:5173` by default (configurable via `--port`).

### Production Build & Preview on Port `8080`

```powershell
cd Source-Code/photora
npm run build
npm run preview -- --port 8080 --host 127.0.0.1
```

Then open **http://localhost:8080** in any modern browser.

---

## 18. APK Build and Installation Instructions

### A. Install the Pre-Built APK on an Android Phone

1. Locate the signed APK:
   ```text
   apk/photora-1.0.0.apk
   ```
2. Copy `photora-1.0.0.apk` to your Android phone via USB, Google Drive, or messaging app.
3. Tap the file on your phone, allow **Install unknown apps** if prompted, and tap **Install**.
4. Or install via USB debugging (`adb`):
   ```powershell
   D:\AndroidTools\sdk\platform-tools\adb.exe install -r "apk\photora-1.0.0.apk"
   ```

### B. Rebuild the APK from Source

The PowerShell script in `Source-Code/photora-android/build-apk.ps1` automatically:
1. Generates crisp PNG launcher icons for `mdpi`, `hdpi`, `xhdpi`, `xxhdpi`, and `xxxhdpi`.
2. Builds Photora with `npx vite build --base=./`.
3. Inlines the compiled CSS and JS into a single self-contained `assets/www/index.html` (avoiding CORS, ES-module, and `loadDataWithBaseURL` black-screen issues) with a safe `localStorage` fallback.
4. Compiles resources with `aapt2`, compiles Java with `javac` (`--release 11`), dexes with `d8`, packs UNIX forward-slash ZIP paths, aligns with `zipalign`, and signs/verifies with `apksigner` (`v2` & `v3`).

```powershell
powershell -ExecutionPolicy Bypass -File "Source-Code\photora-android\build-apk.ps1"
```

---

## 19. Testing and Validation

The following checks have been executed and verified during development:

| Check | Command / Method | Result |
| :--- | :--- | :--- |
| **Production Web Build** | `npm run build` (`vite build`) | Passed (`1597 modules transformed`, `0` errors) |
| **Local Server (`:8080`)** | `vite preview --port 8080` + HTTP check | `GET /`, JS, and CSS all returned **200 OK** |
| **Inlined APK JS Syntax** | `node --check` on extracted `<script>` blocks | Both scripts passed (`exit code 0`) |
| **APK Asset Integrity** | PowerShell ZIP inspection of `photora-1.0.0.apk` | `13` entries, `0` backslash paths, `assets/www/index.html` = `430,405 bytes` |
| **APK Signature Verify** | `apksigner verify --verbose apk/photora-1.0.0.apk` | **PASSED** (`v2: true`, `v3: true`, `1 signer`) |
| **Dataset Counts Check** | Node ES import inspection of `laws.js` | All counts matched source definitions |

> **Manual Verification Note:** Real-device testing on your own Android phone is recommended after installing `apk/photora-1.0.0.apk`. Automated Chrome DevTools browser checks require enabling remote debugging (`chrome://inspect/#remote-debugging`).

---

## 20. Future Enhancements

The following features are **not yet implemented** and are planned for future iterations:

- Cloud account sync across multiple devices (currently local-only via `localStorage`).
- Expanded country coverage with localized languages and city-level ordinances.
- Real camera EXIF/privacy helper (e.g., offline metadata stripping checklist).
- Scheduled native Android push notifications (currently in-app alerts + optional browser Notification API).
- Production release keystore signing for Google Play Store distribution.
- Committed UI screenshots in `assets/screenshots/`.

---

## 21. Project Benefits and Conclusion

### Key Benefits

- **Clarity & Accessibility:** Simplifies public photography awareness into plain English for both beginners and experienced creators.
- **Safety & Respect:** Promotes privacy, guardian consent, calm de-escalation, and respect for sensitive venues.
- **Engaging Learning:** Combines structured lessons, real-life scenarios, 3 interactive games/quizzes, XP, badges, and animated rewards.
- **Offline Portability:** Both the web app and the signed Android APK run smoothly without constant internet access.
- **Privacy by Design:** User profiles, progress, quiz history, and settings remain stored privately on the user's device.

### Conclusion

**Photora** delivers a complete, colourful, mobile-friendly, and practical legal awareness platform that empowers users to *"Capture Moments. Understand Your Rights."* From exploring global laws and testing real-world judgment to tracking progress and carrying an offline Pocket Rights Card, Photora makes responsible public photography education approachable for everyone.

---

<div align="center">

**Built with care for respectful, lawful public photography awareness.**

*Disclaimer: Educational awareness only — not formal legal advice.*

</div>
