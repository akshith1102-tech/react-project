# My React App

A simple React application with basic routing and user registration.

## What does it do?

This app has pages for:
- Home page
- About page  
- Contact form
- User registration
- User login
- View all users (after login)

## How to run it

1. Make sure Node.js is installed
2. In the project folder, run: `npm install`
3. Start the server: `npm run dev`
4. Open http://localhost:5174 in your browser

## Project Structure

```
my-app/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   └── Navigation.css
│   ├── pages/
│   │   ├── Home.jsx and Home.css
│   │   ├── About.jsx and About.css
│   │   ├── Contact.jsx and Contact.css
│   │   ├── Register.jsx and Register.css
│   │   ├── Login.jsx and Login.css
│   │   ├── Users.jsx and Users.css
│   │   ├── NotFound.jsx and NotFound.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
```

## Pages

### Home Page
Shows welcome message. If logged in, shows user name and link to view users.

### About Page
Information about the app.

### Contact Page
Simple contact form with name, email, and message fields.

### Register Page
Create a new account with name, email, password.

### Login Page
Login with email and password.

### Users Page
Shows table of all registered users. Only for logged in users.

## How to test

1. Go to Register and create account
2. Go to Login and enter your details
3. After login, click Users to see table
4. You can delete users from table

## Packages used

- React 19
- React Router 7
- Vite
- CSS

## Data Storage

User data is stored in browser localStorage.

