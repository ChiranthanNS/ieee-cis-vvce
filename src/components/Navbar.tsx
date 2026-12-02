import React, { useState } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Shield } from 'lucide-react';
import { RealtimeIndicator } from './RealtimeIndicator';
import { useAuth } from '../lib/hooks';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/' },
  { name: 'Events', path: '/events' },
  { name: 'Projects', path: '/projects' },
  { name: 'Research', path: '/research' },
  { name: 'Resources', path: '/resources' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Committee', path: '/committee' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const close = () => setMobileOpen(false);
  const goToAbout = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    close();
    if (pathname !== '/') navigate('/');
    requestAnimationFrame(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }));
  };

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="site-nav max-w-7xl mx-auto px-5 sm:px-8">
        <Link to="/" className="site-brand" aria-label="IEEE CIS VVCE home">
          <span className="brand-mark">CIS</span>
          <span className="brand-copy"><strong>IEEE CIS <span>VVCE</span></strong><small>Mysuru, India</small></span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => <NavLink key={item.name} to={item.path} end={item.path === '/'} onClick={item.name === 'About' ? goToAbout : undefined} className={({ isActive }) => `nav-link${isActive && item.name !== 'About' ? ' active' : ''}`}>{item.name}</NavLink>)}
        </nav>

        <div className="nav-actions"><RealtimeIndicator /><Link className="admin-link" to={isAuthenticated ? '/admin' : '/admin-login'} aria-label={isAuthenticated ? 'Admin console' : 'Admin login'}><Shield size={15} /><span>{isAuthenticated ? 'Console' : 'Admin'}</span></Link></div>
        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-expanded={mobileOpen} aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}>{mobileOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
      {mobileOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map((item) => <NavLink key={item.name} to={item.path} end={item.path === '/'} onClick={item.name === 'About' ? goToAbout : close} className={({ isActive }) => `mobile-nav-link${isActive && item.name !== 'About' ? ' active' : ''}`}>{item.name}</NavLink>)}<Link to={isAuthenticated ? '/admin' : '/admin-login'} onClick={close} className="mobile-admin"><Shield size={16} />{isAuthenticated ? 'Admin Console' : 'Admin Login'}</Link></nav>}
    </header>
  );
};
