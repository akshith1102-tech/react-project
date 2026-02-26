# URL Routes Documentation

Your app now uses the following shortened URLs:

## Routes

| Old URL | New URL | Page |
|---------|---------|------|
| `/` | `/` | Home Page |
| `/about` | `/about` | About Page |
| `/contact` | `/help` | Help/Contact Page |
| `/register` | `/reg` | Register Page |
| `/login` | `/login` | Login Page |
| `/users` | `/users` | Users Table (Protected) |

## How to Access

- **Home**: http://localhost:5174/
- **About**: http://localhost:5174/about
- **Help**: http://localhost:5174/help
- **Register**: http://localhost:5174/reg
- **Login**: http://localhost:5174/login
- **Users**: http://localhost:5174/users (only after login)

## Navigation

All internal links have been updated to use the new URLs:
- Navigation bar shows updated links
- Home page shows updated links
- Registration page redirects to `/login`
- Login page links to `/reg` for registration
- All buttons and navigation items use the new shortened URLs

## Testing the Routes

1. Click on navigation links - they use the new URLs
2. Register at `/reg`
3. Login at `/login`
4. View users at `/users`
5. Get help at `/help`
6. Learn about at `/about`

All routes are working correctly with hot-reload enabled.
