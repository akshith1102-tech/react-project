# MyApp - React Router Setup

A modern React application built with Vite, featuring client-side routing using React Router v7+.

## 📦 Project Structure

```
my-app/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx       # Navigation bar component
│   │   └── Navigation.css       # Navigation styles
│   ├── pages/
│   │   ├── Home.jsx            # Home page
│   │   ├── Home.css
│   │   ├── About.jsx           # About page
│   │   ├── About.css
│   │   ├── Contact.jsx         # Contact page with form
│   │   ├── Contact.css
│   │   ├── NotFound.jsx        # 404 page
│   │   └── NotFound.css
│   ├── App.jsx                 # Main app with routing
│   ├── App.css
│   ├── main.jsx                # App entry point with BrowserRouter
│   ├── index.css               # Global styles
│   └── assets/
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Features

- **Client-side Routing**: Using React Router v7+ for seamless page navigation
- **Navigation Component**: Sticky navbar with links to all pages
- **Multiple Pages**:
  - Home: Welcome page with call-to-action buttons
  - About: Information page with feature list
  - Contact: Contact form with input validation
  - 404: Custom not found page for invalid routes
- **Modern Styling**: Gradient backgrounds, smooth transitions, and responsive design
- **Mobile Responsive**: Adapts to different screen sizes
- **Fast Development**: Powered by Vite for instant HMR

## 📋 Installed Packages

```json
{
  "dependencies": {
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-router-dom": "^7.x.x"
  }
}
```

## 🛠️ Available Scripts

### Development
```bash
npm run dev
```
Runs the app in development mode. Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### Build
```bash
npm run build
```
Builds the app for production to the `dist` folder.

### Preview
```bash
npm run preview
```
Preview the production build locally.

### Lint
```bash
npm run lint
```
Run ESLint to check code quality.

## 🗺️ Routing Configuration

Routes are defined in `src/App.jsx`:

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Welcome page |
| `/about` | About | About us page |
| `/contact` | Contact | Contact form page |
| `*` | NotFound | 404 page for undefined routes |

## 🎨 Styling

- **Color Scheme**: Purple gradient (#667eea to #764ba2)
- **Light Mode**: Clean white background with dark text
- **Responsive**: Mobile-first design approach
- **CSS Modules**: Individual component styling with `.css` files

## 📱 Components

### Navigation
Located in `src/components/Navigation.jsx` - Sticky navbar with brand and links

### Pages
- **Home**: Hero section with navigation buttons
- **About**: Information display with feature list
- **Contact**: Form component with state management
- **NotFound**: 404 error page

## 🔄 State Management

- Uses React's built-in `useState` hook
- Contact form demonstrates form state handling
- No external state management library needed for current complexity

## 🚦 Getting Started

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Navigate the app**:
   - Click on navigation links to move between pages
   - Use the browser back/forward buttons
   - The URL updates automatically with route changes

3. **Test the contact form**:
   - Fill out the form on the contact page
   - Submit to see validation and confirmation

## 📚 Next Steps

- Add more pages as needed
- Integrate with a backend API
- Add authentication/authorization
- Implement state management (Context API, Redux, etc.)
- Add data fetching with React Query or SWR
- Add animations with Framer Motion
- Implement error boundaries

## 🔗 Useful Links

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Vite Documentation](https://vite.dev)

## 📝 License

This project is open source and available under the MIT License.
