# 🎬 Movie Search App

A modern and responsive React-based web app that allows users to search for movies using the OMDb API via a secure backend proxy. Designed for speed, usability, and mobile-friendliness.

**Live Demo:** [https://sunilkumarbais.github.io/movie-search-app/](https://sunilkumarbais.github.io/movie-search-app/)

---

## ✨ Features

- 🔍 **Movie Search** — Search any movie by title.
- 📄 **Pagination** — Navigate through multiple pages of results.
- ⏳ **Loading Indicators** — Visual feedback during searches.
- ❌ **Error Handling** — Graceful error messages for API issues.
- 🔐 **Secure API Calls** — Backend proxy to keep API key private.
- 📱 **Responsive Design** — Works on desktop, tablet, and mobile.

---

## 🛠 Tech Stack

| Part       | Technology                      |
|------------|----------------------------------|
| Frontend   | React.js, Axios, CSS             |
| Backend    | Node.js, Express, OMDb API       |
| Deployment | GitHub Pages (Frontend), Render (Backend) |

---

## 🌐 Live Link

[**Click here to view the app**](https://sunilkumarbais.github.io/movie-search-app/)

---

## 🚀 Getting Started (Local Development)

### Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend

2. Create a .env file with:
       OMDB_API_KEY=your_api_key_here
3. Install dependencies:
      npm install
4. Start the backend:
      npm start
   
### Frontend Setup
    cd frontend
    1. Create a .env file with:
         REACT_APP_API_BASE=http://localhost:5000
    2. Install dependencies:
         npm install
    3. Start the frontend:
         npm start

📦 Deployment

    1. Add the homepage key in package.json:
         "homepage": "https://<username>.github.io/movie-search-app"
    2. Deploy:
         npm run deploy

Backend Deployment (Render)

    Push your backend code to GitHub.
    Go to Render.com → Create New → Web Service.
    Select your backend repo, set Root Directory to backend.
    Add environment variables in Render Dashboard.
    Deploy and get the live backend URL.

🤝 Contribution

    Fork the repo.
    Create a feature branch.
    Submit a pull request with detailed changes.


📜 License

    This project is licensed under the MIT License — free to use, modify, and distribute.


🙌 Acknowledgements

    OMDb API for movie data.
    React for the frontend framework.
    Render & GitHub Pages for hosting.


---

If you want, I can also **add GitHub badges, screenshots, and a features GIF** to make it look even more professional for recruiters. That would make your README pop visually.

