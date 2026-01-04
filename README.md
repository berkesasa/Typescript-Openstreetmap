# Location Search App

This project is a modern location search and mapping application developed using React and TypeScript. It utilizes OpenStreetMap and Nominatim API infrastructure to allow users to search for any location, list results, and view them on an interactive map. The interface is designed with **shadcn/ui** components and features a default **Dark Mode** theme.

## 🚀 Features

*   **Location Search:** Real-time location and address search via Nominatim API.
*   **Interactive Map:** Display of selected locations on a map using Leaflet.js infrastructure.
*   **Modern UI:** A stylish and user-friendly interface developed with shadcn/ui and Tailwind CSS.
*   **Responsive Design:** Grid structure fully compatible with both mobile and desktop devices.
*   **Dark Mode:** Eye-friendly dark theme design.
*   **Custom Design:** Features a custom black marker icon on the map.

## 🛠️ Technologies

This project was built using the following technologies:

*   **[React](https://react.dev/)**: JavaScript library for building user interfaces.
*   **[TypeScript](https://www.typescriptlang.org/)**: JavaScript superset providing type safety.
*   **[Vite](https://vitejs.dev/)**: Fast and modern frontend development tool.
*   **[Tailwind CSS](https://tailwindcss.com/)**: Utility-first CSS framework (v4).
*   **[shadcn/ui](https://ui.shadcn.com/)**: Customizable and accessible UI components.
*   **[React Leaflet](https://react-leaflet.js.org/)**: Leaflet map components for React.
*   **[OpenStreetMap Nominatim](https://nominatim.org/)**: Location data and search service.

## 📦 Installation and Setup

Follow these steps to run the project in your local environment:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/username/location-search.git
    cd location-search
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

4.  Navigate to `http://localhost:5173` in your browser to view the application.

## 📂 Project Structure

```
src/
├── api/              # API requests and type definitions (search.ts, Place.ts)
├── components/       # React components
│   ├── ui/           # shadcn/ui components (Button, Input, Card, etc.)
│   ├── LocationSearch.tsx  # Search panel component
│   └── Map.tsx             # Map component
├── App.tsx           # Main application component and layout
└── index.css         # Tailwind and global styles
```
