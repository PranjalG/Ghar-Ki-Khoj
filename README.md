# Ghar ki Khoj

A full-stack rental space finder built with the **MEAN** stack (MongoDB, Express, Angular, Node.js). Browse, filter, and compare rental listings — flats and houses — with user authentication and personalized favorites.

> **Ghar ki Khoj** means *"Search for a Home"* in Hindi.

**Repository:** [github.com/PranjalG/Ghar-Ki-Khoj](https://github.com/PranjalG/Ghar-Ki-Khoj)

[![Watch the video]([[https://youtube.com](https://youtu.be/eHpgTCTS5tQ?si=VN_LmMRrGoO6TaX3)](https://youtu.be/KMfkHITcUXg?si=hAoODp65EfQ05pKV))]([[https://youtu.be](https://youtu.be/eHpgTCTS5tQ?si=VN_LmMRrGoO6TaX3)](https://youtu.be/KMfkHITcUXg?si=hAoODp65EfQ05pKV))
[![Watch the video]([https://youtube.com](https://youtu.be/eHpgTCTS5tQ?si=VN_LmMRrGoO6TaX3))]([https://youtu.be](https://youtu.be/eHpgTCTS5tQ?si=VN_LmMRrGoO6TaX3))

## Features

- **User authentication** — Sign up and log in via Firebase Authentication
- **Browse rentals** — View all available rental spaces in a card-based layout
- **Advanced filtering** — Filter by property type, bedroom type, family preference, food preference, distance, and rent
- **Address search** — Find listings by address keyword
- **CRUD operations** — Add, view, edit, and delete rental listings
- **Favorites** — Save rentals to a personal favorites list
- **Side-by-side comparison** — Compare saved rentals with customizable visible fields (rent, distance, preferences, availability, owner contact)

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | Angular 16, Bootstrap 3, RxJS     |
| Backend    | Node.js, Express 4                  |
| Database   | MongoDB with Mongoose               |
| Auth       | Firebase Authentication             |

---

## Project Structure

```
Ghar-Ki-Khoj/
├── backend/
│   ├── app.js                  # Express server & REST API routes
│   ├── database/
│   │   ├── mongoose.js         # MongoDB connection
│   │   └── models/
│   │       ├── rentals.js      # Rental listing schema
│   │       └── userfav.js      # User favorites & preferences schema
│   └── package.json
├── frontend/
│   ├── src/
│   │   └── app/
│   │       ├── auth/           # Login, signup, auth guard
│   │       ├── compare/        # Rental comparison view
│   │       ├── rentals/        # List, detail, create, edit components
│   │       ├── shared/         # Web service, alerts, spinners
│   │       └── models/         # TypeScript interfaces
│   ├── angular.json
│   └── package.json
└── README.md
```

---

## Prerequisites

Before running the project, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or later recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally)
- [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)
- A [Firebase](https://firebase.google.com/) project with **Email/Password** authentication enabled

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/PranjalG/Ghar-Ki-Khoj.git
cd Ghar-Ki-Khoj
```

### 2. Set up MongoDB

Start MongoDB locally. The app connects to:

```
mongodb://localhost:27017/rentals
```

You can change this connection string in `backend/database/mongoose.js`.

### 3. Set up Firebase Authentication

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com/)
2. Enable **Email/Password** sign-in under Authentication → Sign-in method
3. Copy your Web API key and update it in `frontend/src/app/auth/auth.service.ts` (replace the existing `key=` value in the Firebase REST API URLs)

### 4. Install and run the backend

```bash
cd backend
npm install
node app.js
```

The API server starts on **http://localhost:3000**.

### 5. Install and run the frontend

Open a new terminal:

```bash
cd frontend
npm install
ng serve
```

The Angular app starts on **http://localhost:4200** (default Angular dev server port).

### 6. Open the app

Navigate to **http://localhost:4200** in your browser. You will be redirected to the authentication page. Sign up for a new account or log in to access rental listings.

---

## API Endpoints

| Method | Endpoint                  | Description                              |
|--------|---------------------------|------------------------------------------|
| GET    | `/rentals`                | Get all rental listings                  |
| GET    | `/rentals/:rentalId`      | Get a single rental by ID                |
| POST   | `/rentals`                | Create a new rental listing              |
| POST   | `/rentals/filtered`       | Get rentals matching filter criteria     |
| POST   | `/rentals/address`        | Search rentals by address                |
| PATCH  | `/rentals/:id`            | Update a rental listing                  |
| DELETE | `/rentals/:id`            | Delete a rental listing                  |
| GET    | `/userfavs/:emailId`        | Get user favorites by email              |
| POST   | `/users`                  | Create a new user profile                |
| PATCH  | `/userfavs/:id`           | Update user favorites                    |
| PATCH  | `/users/:userEmail`       | Update user comparison preferences       |

---

## Rental Data Model

Each rental listing includes:

| Field                  | Type   | Description                        |
|------------------------|--------|------------------------------------|
| `owner`                | String | Owner name                         |
| `owner_contact`        | Number | Owner phone number                 |
| `type`                 | String | Property type (Flat / House)       |
| `bedroom_type`         | String | Bedroom configuration              |
| `family_preference`    | String | Family / bachelor preference       |
| `food_preference`      | String | Veg / non-veg preference           |
| `address`              | String | Street address                     |
| `city`                 | String | City                               |
| `landmark`             | String | Nearby landmark                    |
| `distance`             | Number | Distance from reference point (km) |
| `rent`                 | Number | Monthly rent                       |
| `expected_availability`| String | Move-in date                       |
| `refree`               | String | Reference person name              |
| `refree_contact`       | Number | Reference contact number           |
| `comments`             | String | Additional notes                   |
| `image_path`           | String | Image URL or path                  |
| `created_by`           | String | Email of the user who created it   |
| `last_update`          | String | Last updated timestamp             |

---

## App Routes

| Path                              | Component            | Auth Required |
|-----------------------------------|----------------------|---------------|
| `/auth`                           | Login / Signup       | No            |
| `/rental-spaces`                  | Rental list          | Yes           |
| `/rental-spaces/new`              | Add new rental       | Yes           |
| `/rental-spaces/:rentalId`        | Rental detail        | Yes           |
| `/rental-spaces/:rentalId/edit`   | Edit rental          | Yes           |
| `/compare`                        | Compare favorites    | Yes           |

---

## Development Notes

- The backend enables CORS for all origins to allow the Angular dev server to communicate with the API.
- User session data is persisted in `localStorage` with automatic token expiration handling.
- Filter logic on the backend supports partial filter combinations (any subset of the four categorical filters plus distance and rent sliders).
- The frontend `WebService` points to `http://localhost:3000` — update this in `frontend/src/app/shared/web.service.ts` if you deploy the API elsewhere.

---

## License

This project is licensed under the ISC License.
