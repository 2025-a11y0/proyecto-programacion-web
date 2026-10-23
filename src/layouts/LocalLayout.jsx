// src/layouts/LocalLayout.jsx
import { Outlet } from 'react-router-dom';
import NavbarLocal from '../partials/NavbarLocal';
import SidebarLocal from '../partials/SidebarLocal';
import FooterLocal from '../partials/FooterLocal';
import Avisos from '../widgets/Avisos';

export default function LocalLayout() {
  return (
    <div className="app">
      <NavbarLocal />
      <div className="body">
        <SidebarLocal />
        <main className="main">
          <Outlet />
        </main>
      </div>
      <FooterLocal />
      <Avisos />
    </div>
  );
}