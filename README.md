# 📧 Automated Email Engagement & Activity Distribution System

## 📋 Assessment Overview
This project is a backend simulation system designed to automate email interactions between multiple accounts. It intelligently distributes activity and progressively scales sending behavior over time to mimic natural human communication.

## 🚀 Key Features
*   *Account Management:* APIs to create, manage, enable, or disable accounts with specific activity limits.
*   *Dynamic Scaling:* Gradually increases daily email limits to simulate natural reputation growth.
*   *Intelligent Distribution Engine:* Randomly shuffles sender and receiver pairs to maintain a balanced interaction flow.
*   *Conversation Simulation:* Automatically generates positive interactions and maintains interaction history.
*   *Reputation Tracking:* Monitors engagement quality and provides growth metrics for each account.

## 🛠️ Technology Stack
*   *Language:* Node.js
*   *Web Framework:* Express.js
*   *Utility:* UUID (for unique account and interaction tracking)
*   *Architecture:* Modular REST API design

## 📥 Getting Started
Follow these steps to run the project locally:

1. *Clone the repository:*
   ```bash
   git clone [YOUR_REPOSITORY_URL]
   npm install
   *Start the Server:*
   ```bash
   node index.js

### Example API Response (GET /api/analytics)
Jab aap is endpoint ko hit karte hain, toh aapko aisa data milta hai:

[
  {
    "id": "abc-123-uuid",
    "email": "user@example.com",
    "status": "enabled",
    "dailyLimit": 5,
    "sentToday": 1,
    "reputation": 0.1
  }
]
