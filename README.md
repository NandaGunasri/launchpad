🚀 LaunchPad
Student Startup Marketplace & Innovation Validation Platform
<p align="center"> <b>Showcase. Support. Rise.</b> </p> <p align="center"> <a href="https://nandagunasri.github.io/launchpad/"> <img src="https://img.shields.io/badge/Live-Demo-00C9A7?style=for-the-badge&logo=vercel&logoColor=white" /> </a> <img src="https://img.shields.io/badge/Version-1.0-6C63FF?style=for-the-badge" /> <img src="https://img.shields.io/badge/Frontend-Only-orange?style=for-the-badge" /> <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" /> </p>
🌐 Live Demo

👉 https://nandagunasri.github.io/launchpad/

🎯 What is LaunchPad?

LaunchPad is a modern SaaS-inspired student startup validation platform where students can:

🚀 Publish startup ideas

🔥 Support promising innovations

📊 Compete using innovation scores

🏆 Appear on a live leaderboard

It simulates a real-world startup validation ecosystem using weighted engagement logic and dynamic ranking algorithms.

✨ Core Features
Feature	Description
👤 Authentication	Signup, Login & Session Handling
🚀 Idea Publishing	Upload idea with category, description & funding goal
🔥 Support System	Back ideas to increase their ranking
📊 Innovation Score	Weighted scoring logic
🏆 Leaderboard	Top 5 trending ideas with golden #1 badge
📈 Funding Progress	Animated funding progress bars
🌙 Dark / Light Mode	Smooth theme toggle
🎨 Glassmorphism UI	Modern gradient + blur-based UI
📱 Fully Responsive	Works across devices
🧠 Innovation Scoring Logic

LaunchPad ranks ideas using weighted engagement:

Innovation Score = (Supports × 5) + Views

Supports represent meaningful engagement

Views contribute gradual visibility score

Prevents passive browsing from dominating ranking

This ensures fairness and realistic validation modeling.

🏗️ Project Architecture

LaunchPad is built using pure frontend architecture:

launchpad/
│
├── index.html        → Homepage + Leaderboard
├── explore.html      → Browse & Filter Ideas
├── profile.html      → Upload & Manage Ideas
├── login.html        → User Login
├── signup.html       → User Registration
├── style.css         → UI Styling & Animations
├── script.js         → Application Logic
Data Flow

User signs up → stored in LocalStorage

Login session maintained via LocalStorage

Ideas stored in LocalStorage

Supports update score dynamically

Leaderboard auto-sorts by innovation score

No backend. No frameworks. Pure client-side logic.

💾 Important – Data Storage Notice

⚠️ LaunchPad uses LocalStorage (browser-based storage).

This means:

Data is stored only in your browser

Data will be permanently lost if:

You clear browser history

You clear site data

You use Incognito mode

You switch device/browser

This is currently a frontend prototype.
Future versions will include backend database integration.

🛠️ Tech Stack

HTML5

CSS3 (Glassmorphism + Modern Gradients)

Vanilla JavaScript

LocalStorage API

No frameworks used.
Built to demonstrate frontend architecture fundamentals.

🔮 Future Roadmap

🔐 Backend Integration (Node.js + MongoDB)

☁️ Cloud Database Sync

🏆 Real Voting Restrictions

💬 Comment System

📊 Analytics Dashboard

🌍 Public Global Leaderboard

🎓 Why This Project Matters

LaunchPad demonstrates:

Client-side state management

Session handling

Ranking algorithms

Dynamic rendering

UI/UX design principles

SaaS-style interface development

This project showcases practical frontend engineering skills beyond static website design.

👩‍💻 Author

Built by Nanda Gunasri
Frontend Developer | UI/UX Enthusiast | Innovation Builder

⭐ Support

If you found this project interesting, give it a ⭐ on GitHub.

Innovation starts with visibility 🚀
