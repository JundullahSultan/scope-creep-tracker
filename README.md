# ScopeCreep 🚀 
**Freelance Budget & Time Tracker**

ScopeCreep is a React-based budget and time tracker designed for freelancers managing multiple clients. It allows users to set starting budgets, log work sessions with custom hourly rates, and instantly calculate remaining balances to prevent scope creep. 

![ScopeCreep App Screenshot](https://via.placeholder.com/800x400.png?text=Add+a+screenshot+of+your+app+here)

## 🌍 Live Demo
[View the live project here](https://your-vercel-url-goes-here.vercel.app) *(Update this link once deployed!)*

## ✨ Features
* **Project Dashboard:** View all active clients, project names, and remaining budgets at a glance.
* **Dynamic Budget Tracking:** * 🟢 **Green:** Profitable (Budget remaining)
  * ⚪ **Gray:** Budget exactly maxed out
  * 🔴 **Red:** Scope Creep! (Unpaid overtime)
* **Session Logging:** Calculate session costs on the fly based on hours worked and your specific hourly rate for that client.
* **Responsive Dark Mode:** A sleek, high-contrast UI built with CSS Grid and Flexbox that looks great on both desktop and mobile devices.

## 🛠️ Tech Stack & Concepts Learned
This project was built from scratch to master core React fundamentals, completely bypassing "tutorial hell."

* **React.js**
  * Lifting State Up
  * Controlled Elements & Forms
  * Derived State (Calculating costs without unnecessary `useState` hooks)
  * Immutable Array Updates (Using `.map()` to update specific objects in state)
* **CSS3** (Custom Dark Mode, CSS Grid, Media Queries)
* **Deployed via Vercel**

## 💻 Local Setup
To run this project locally on your machine:

1. Clone the repository:
   ```bash
   git clone [https://github.com/JundullahSultan/scope-creep-tracker.git](https://github.com/your-username/scope-creep-tracker.git)