# Getting Started with Car Sales Frontend

This is a complete Angular 17+ frontend application for a Car Sales Website.

## Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher) or yarn

## Installation

1. Navigate to the project directory:
```bash
cd car-sales-frontend
```

2. Install dependencies:
```bash
npm install
```

## Configuration

Before running the application, make sure to configure your backend API URL:

1. Open `src/environments/environment.ts`
2. Update the `apiUrl` to match your Spring Boot backend URL:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'  // Update this
};
```

## Running the Application

### Development Server

```bash
npm start
```

The application will be available at `http://localhost:4200/`

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Running Unit Tests

```bash
npm test
```

## Project Structure

```
src/app/
├── core/                  # Core module
│   ├── config/           # Configuration files
│   ├── guards/           # Route guards
│   ├── interceptors/     # HTTP interceptors
│   ├── models/           # TypeScript interfaces
│   └── services/         # Core services
├── shared/               # Shared module
│   └── components/       # Reusable components
└── features/             # Feature modules
    ├── auth/             # Authentication
    ├── home/             # Home page
    ├── cars/             # Car listings
    ├── favorites/        # Favorites
    ├── profile/          # User profile
    ├── dealer/           # Dealer dashboard
    ├── admin/            # Admin panel
    └── purchase-requests/# Purchase requests
```

## Key Features

- ✅ Authentication with JWT tokens
- ✅ Role-based access control (USER, DEALER, ADMIN)
- ✅ Car listings with advanced filtering
- ✅ Car details with image carousel
- ✅ Favorites system
- ✅ Purchase request management
- ✅ Dealer dashboard for managing listings
- ✅ Admin panel
- ✅ Dark mode support
- ✅ Fully responsive design

## Available Routes

- `/` - Home page
- `/login` - Login page
- `/register` - Registration page
- `/cars` - Browse all cars
- `/cars/:id` - Car details
- `/favorites` - User favorites (requires auth)
- `/profile` - User profile (requires auth)
- `/purchase-requests` - Purchase requests (requires auth)
- `/dealer/listings` - Dealer listings (requires DEALER role)
- `/admin` - Admin panel (requires ADMIN role)

## Default User Roles

- **USER**: Can browse cars, add favorites, make purchase requests
- **DEALER**: Can create and manage car listings
- **ADMIN**: Can manage users, approve dealers, view statistics

## Notes

- All API calls are configured through `src/app/core/config/api.config.ts`
- JWT tokens are automatically refreshed using the refresh token
- The application uses Angular Material for UI components
- State management is set up with NgRx (ready for implementation)
- All components are standalone components (Angular 17+ feature)

## Troubleshooting

### CORS Issues

If you encounter CORS errors when connecting to your backend, make sure your Spring Boot backend has CORS configured to allow requests from `http://localhost:4200`.

### API Connection Issues

Verify that:
1. Your backend is running
2. The API URL in `environment.ts` matches your backend URL
3. The backend endpoints match the endpoints defined in `api.config.ts`
