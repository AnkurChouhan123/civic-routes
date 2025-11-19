# 🏙️ Civic Routes – Municipality Complaint Management System

Civic Routes is a modern web application built with **React + Vite + Tailwind + Supabase** that allows local citizens to submit complaints related to municipal issues. Authorities/admins can view, update, and manage complaints in real time.

---

## 🚀 Features

### 👨‍💻 Users
- Create complaints with:
  - Title
  - Description
  - Category (Garbage, Water, Road, Electricity, etc.)
  - Image URL
- View all submitted complaints
- Track complaint status (Pending, In Progress, Fixed)
- Dark mode support
- Image preview modal
- Animated UI using Framer Motion
- Toast notifications

### 🛠️ Admins
- Login using predefined admin email
- View all complaints
- Update complaint status
- Filter complaints by category
- See complaint images
- Dark mode support
- Animated dashboard UI

---

## 🧱 Tech Stack

| Technology | Purpose |
|-----------|----------|
| **React + Vite** | Frontend |
| **Tailwind CSS** | Styling |
| **Framer Motion** | Animations |
| **Supabase** | Authentication + Database |
| **Vercel** | Deployment (Frontend) |

---

## 📁 Project Structure

src/
├─ components/
│ ├─ Navbar.jsx
│ ├─ Sidebar.jsx
│ ├─ StatusBadge.jsx
│ ├─ ImageModal.jsx
│
├─ context/
│ ├─ ThemeContext.jsx
│ ├─ ToastContext.jsx
│
├─ pages/
│ ├─ Login.jsx
│ ├─ UserDashboard.jsx
│ ├─ AdminDashboard.jsx
│
├─ supabase.js
├─ App.jsx
├─ main.jsx
├─ index.css