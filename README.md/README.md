# She Can Foundation Portal

A full-stack web application built using HTML, CSS, JavaScript, Node.js, Express.js, MongoDB Atlas, and Mongoose.

This project allows visitors to submit contact forms and provides an admin dashboard to manage submissions.

---

## Features

### User Side

- Responsive Contact Form
- Form Validation
- Success/Error Messages
- Data Stored in MongoDB Atlas

### Admin Dashboard

- View All Submissions
- Search Submissions
- Delete Submissions
- Export Submissions as CSV
- Submission Statistics
- Today's Submission Count
- Unique Email Count

---

## Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

---

## Project Structure

```
she-can-foundation/
│
├── client/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── admin.html
│   ├── admin.css
│   └── admin.js
│
└── server/
    ├── models/
    │   └── Contact.js
    │
    ├── routes/
    │   └── contactRoutes.js
    │
    ├── server.js
    ├── package.json
    ├── .env
    └── .gitignore
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/she-can-foundation.git
```

### Install Backend Dependencies

```bash
cd server
npm install
```

### Create .env

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

### Start Backend

```bash
npm run dev
```

---

## API Endpoints

### Create Submission

```http
POST /api/contact
```

### Get All Submissions

```http
GET /api/contact
```

### Delete Submission

```http
DELETE /api/contact/:id
```

---

## Screenshots

### Contact Form

(Add Screenshot Here)

### Admin Dashboard

(Add Screenshot Here)

---

## Future Improvements

- Authentication
- Role-Based Access
- Email Notifications
- Analytics Dashboard
- Dark Mode
- Deployment

---

## Author

Pratham Singh

Full Stack Internship Project