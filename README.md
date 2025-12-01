# Car Sales Frontend

Angular 17+ frontend application for Car Sales Website with support for Users, Dealers, and Admin roles.

## Features

- 🔐 Authentication with JWT (access + refresh tokens)
- 🚗 Car listings with advanced filtering
- 👤 User profiles and favorites
- 🏪 Dealer dashboard for managing listings
- 👑 Admin panel for user and content management
- 💰 Purchase request system
- 🌙 Dark mode support
- 📱 Fully responsive design

## Technology Stack

- Angular 17+
- Angular Material
- NgRx for state management
- RxJS
- TypeScript
- SCSS

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm start
```

3. Navigate to `http://localhost:4200/`

## Project Structure

```
src/app/
  core/
    services/        # Core services (auth, interceptors)
    guards/          # Route guards
    interceptors/    # HTTP interceptors
    models/          # TypeScript interfaces
  shared/
    components/      # Reusable UI components
    pipes/           # Custom pipes
  features/
    auth/            # Authentication module
    home/            # Home page
    cars/            # Car listings
    favorites/       # Favorites feature
    profile/         # User profile
    dealer/          # Dealer dashboard
    admin/           # Admin panel
```

## API Configuration

Update the API base URL in `src/app/core/config/api.config.ts` to point to your Spring Boot backend.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Testing

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).
