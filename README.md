# 🚀 SkillSwap AI

An AI-powered skill exchange platform where users can **teach**, **learn**, connect with like-minded people, and receive intelligent skill recommendations.

---

## 📌 Features

### 👤 User Authentication
- Secure Registration
- Secure Login
- JWT Authentication
- Password Encryption (bcrypt)

### 🎯 Skill Management
- Add Teaching Skills
- Add Learning Skills
- View Personal Skills
- Skill Categories

### 🔍 Smart Skill Search
- Search users by skills
- View user profiles
- Send connection requests

### 🤝 Connection System
- Send Requests
- Accept Requests
- Reject Requests
- Connected Users List

### 🤖 AI Recommendation Engine
Automatically recommends users who can teach the skills you want to learn.

Example:

You Learn:
- Java
- React

Recommended:
- Users who Teach Java
- Users who Teach React

### 💬 Chat Module
- Connected users can chat
- Real-time messaging interface
- Conversation history

### 👤 User Profile
- View Profile
- Edit Profile
- Update Bio
- View Skills

---

# 🛠 Tech Stack

## Frontend
- React.js
- React Router
- Axios
- CSS3
- Bootstrap
- Lucide React Icons

## Backend
- Node.js
- Express.js

## Database
- MySQL

## Authentication
- JWT
- bcrypt

---

# 📂 Project Structure

```
SkillSwap-AI
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── styles
│   │   └── App.jsx
│   │
│   └── package.json
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

# 🗄 Database Tables

- users
- skills
- user_skills
- requests
- messages

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/SkillSwap-AI.git
```

```
cd SkillSwap-AI
```

---

## Install Backend

```bash
cd backend
npm install
```

---

## Install Frontend

```bash
cd ../frontend
npm install
```

---

## Configure Environment

Create a `.env` file inside the backend folder.

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=skillswap

JWT_SECRET=your_secret_key
```

---

## Start Backend

```bash
cd backend
npm run dev
```

---

## Start Frontend

```bash
cd frontend
npm run dev
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |

---

## Skills

| Method | Endpoint |
|---------|----------|
| GET | /api/skills |
| POST | /api/skills/add |
| GET | /api/skills/user/:id |

---

## Search

| Method | Endpoint |
|---------|----------|
| GET | /api/search/:skill |

---

## Matches

| Method | Endpoint |
|---------|----------|
| GET | /api/match/:id |

---

## Requests

| Method | Endpoint |
|---------|----------|
| POST | /api/request/send |
| GET | /api/request/:id |
| PUT | /api/request/accept |
| PUT | /api/request/reject |
| GET | /api/request/connected/:id |

---

## Profile

| Method | Endpoint |
|---------|----------|
| GET | /api/profile/:id |
| PUT | /api/profile/update |

---

## Chat

| Method | Endpoint |
|---------|----------|
| GET | /api/chat/:sender/:receiver |
| POST | /api/chat/send |

---

# 🤖 AI Matching Logic

The recommendation engine compares:

```
Current User (LEARN Skills)

↓

Find Users

↓

Same Skill

↓

TEACH Type

↓

Recommend User
```

---

# 🎨 UI Design

Current Design Inspiration

- Setrex Webflow Template
- Modern SaaS Dashboard
- Glassmorphism
- Dark Theme
- Responsive Layout

---

# 🚀 Future Enhancements

- Video Calling
- Real-time Chat using Socket.IO
- Skill Rating System
- Admin Dashboard
- OAuth Login
- Email Verification
- Resume Sharing

---

# 👨‍💻 Developers

- **Raunak Panchal**
---

# 📜 License

This project is developed for educational and learning purposes.

---

# ⭐ Support

If you like this project,

⭐ Star the repository

🍴 Fork the repository

🐞 Report issues

💡 Suggest new features

---

## 📷 Screenshots

Add screenshots here after deployment.

```
Home Page
<img width="1052" height="498" alt="image" src="https://github.com/user-attachments/assets/19ac26e4-1b8b-47c7-888b-ba6b618c0ee2" />
<img width="1056" height="507" alt="image" src="https://github.com/user-attachments/assets/3d5ba42f-de4b-451f-82dd-1d661cc6c891" />


Dashboard
<img width="1047" height="548" alt="image" src="https://github.com/user-attachments/assets/927221da-23ec-4990-985a-d14196148ebe" />


Search Users
<img width="1056" height="503" alt="image" src="https://github.com/user-attachments/assets/1319755f-f30a-4451-be62-eb5d5f812c44" />

<img width="1071" height="549" alt="image" src="https://github.com/user-attachments/assets/ce270cae-22b0-4af8-8721-fc8122720240" />


Requests

<img width="1049" height="545" alt="image" src="https://github.com/user-attachments/assets/2e9f54bf-bf6b-4584-af3a-f92c66edd8c6" />
<img width="411" height="432" alt="image" src="https://github.com/user-attachments/assets/59bbb1c0-46fc-46d3-af16-85d7d28b1100" />



Chat

<img width="1072" height="550" alt="image" src="https://github.com/user-attachments/assets/129d9e6a-0729-4674-a2ee-96f3e4bfa8b4" />


Profile
<img width="1067" height="546" alt="image" src="https://github.com/user-attachments/assets/76cc0d12-ecdc-44c9-957c-e0bfdeb170ae" />

```

---

# 📬 Contact

**Developer:** Raunak Panchal

GitHub: https://github.com/raunakcommits

Email: raunak.panchal24@sakec.ac.in
