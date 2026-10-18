// src/layouts/LocalLayout.jsx
import { Outlet } from 'react-router-dom';
import NavbarLocal from '../partials/NavbarLocal';
import SidebarLocal from '../partials/SidebarLocal';
import FooterLocal from '../partials/FooterLocal';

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
    </div>
  );
}
