import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Leaout/Root.jsx';
import Home from './Component/Home.jsx';
import About from './Component/About.jsx';
import Login from './Component/Login.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true, Component: Home
      },
      {
        path: "/about", Component: About
      },
      {
        path: "/app",
        Component: App
      },
      {
        path:"/login",
        Component:Login
      }
    ]
  }

]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
