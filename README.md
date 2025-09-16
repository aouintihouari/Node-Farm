# 🌱 Node Farm (TypeScript + Express)

This project is a re-implementation of the **Node.js Farm** app from [Jonas Schmedtmann's Node.js course](https://www.udemy.com/course/nodejs-express-mongodb-bootcamp/).  
While the original project was built with **vanilla Node.js**, this version uses **TypeScript** and **Express.js**, following a more structured architecture with routes and controllers.

---

## 🚀 Features

- Built with **TypeScript** for type safety
- **Express.js** for routing and server handling
- **Environment variables** support with `dotenv`
- Clean **MVC-like structure**:
  - `routes/` → define application routes
  - `controllers/` → handle logic for each route
  - `templates/` → HTML templates for rendering
  - `utils/` → helper functions
- Supports multiple endpoints:
  - `/` and `/overview` → render overview page
  - `/products` → render products page
- Development with **ts-node-dev**
- Production build with `tsc`

---

## 📸 Screenshots

### Overview Page

![Overview Screenshot](./overview-screenshot.png)

### Product Page

![Product Screenshot](./product-screenshot.png)

---

## 📂 Project Structure

```
.
├── dist/              # Compiled JavaScript (ignored in git)
├── src/
│   ├── controllers/   # Route handlers
│   ├── routes/        # Express routes
│   ├── templates/     # HTML templates
│   ├── utils/         # Utility functions
│   ├── app.ts         # Express app configuration
│   └── server.ts      # Entry point
├── .env               # Environment variables (not committed)
├── package.json
├── tsconfig.json
└── .gitignore
```

---

## ⚙️ Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/node-farm-ts.git
   cd node-farm-ts
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```env
   PORT=5000
   ```

---

## 🛠️ Development

Run the app in development mode with hot reloading:

```bash
npm run dev
```

---

## 📦 Build & Run in Production

1. Build the project:

   ```bash
   npm run build
   ```

2. Start the server:
   ```bash
   npm start
   ```

---

## 🌍 Endpoints

- `GET /` → Overview page
- `GET /overview` → Overview page
- `GET /products` → Products page

---

## 📖 Notes

- This project is **not identical** to the one from Jonas' course.
- Instead of vanilla Node.js, it uses **Express.js** for cleaner routing.
- The architecture is modular and scalable, following **routes + controllers** separation.
- Templates and data handling follow the same logic as in the original course, but implemented with modern tooling.

---

## 🧑‍💻 Author

Built with ❤️ by [Houari Aouinti](https://github.com/aouintihouari) as part of the **Node.js course by Jonas Schmedtmann**, reimagined with **TypeScript + Express**.
