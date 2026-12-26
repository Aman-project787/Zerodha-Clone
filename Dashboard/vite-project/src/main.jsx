
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css';
import ReactDOM from "react-dom/client";
import Home from './components/Home.jsx';
import Login from './components/Login.jsx'
import Dashboard from "./components/Dashboard.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login/>}/>
        

          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);