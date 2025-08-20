
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/teams', label: 'Equipos', icon: '1️⃣' },
    { path: '/members', label: 'Miembros', icon: '2️⃣' },
    { path: '/songs', label: 'Canciones', icon: '3️⃣' },
    { path: '/setlists', label: 'Setlists', icon: '4️⃣' },
    { path: '/rehearsals', label: 'Ensayos', icon: '5️⃣' },
    { path: '/events', label: 'Eventos', icon: '6️⃣' },
  ];

  return (
    <div className="w-64 text-white p-6 shadow-lg" style={{ background: 'linear-gradient(to bottom, #3E5F44, #5E936C)' }}>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">🎵 Ministerio</h2>
        <p className="text-sm mt-1" style={{ color: '#E8FFD7' }}>Panel de Administración</p>
      </div>
      
      <nav>
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link 
                to={item.path} 
                className={`flex items-center py-3 px-4 rounded-xl transition duration-200 ${
                  location.pathname === item.path 
                    ? 'text-white shadow-md' 
                    : 'hover:text-white'
                }`}
                style={{
                  backgroundColor: location.pathname === item.path ? '#93DA97' : 'transparent',
                  color: location.pathname === item.path ? '#3E5F44' : '#E8FFD7'
                }}
                onMouseEnter={(e) => {
                  if (location.pathname !== item.path) {
                    e.target.style.backgroundColor = 'rgba(232, 255, 215, 0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (location.pathname !== item.path) {
                    e.target.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <span className="mr-3 text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;


