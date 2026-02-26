import React, { useState } from 'react';
import Navbar from './components/Navbar';
import LoginForm from './components/LoginForm';
import FarmerDashboard from './components/FarmerDashboard';
import BuyerDashboard from './components/BuyerDashboard';
import AdminDashboard from './components/AdminDashboard';
import type { User } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <div className="app-shell">
      <Navbar currentUser={currentUser} onLogout={handleLogout} onSwitchRoleView={() => null} />
      <main className="app-main">
        <div className="app-container">
          <section>
            <div className="card">
              <span className="chip">
                <span className="chip-dot" />
                Rural entrepreneurship, powered by tech
              </span>
              <h1 style={{ marginTop: '1rem' }}>Support value-added agriculture</h1>
              <p className="text-muted">
                AgroValue connects farmers who create processed foods and handmade goods directly
                with global buyers. The platform helps them brand, showcase, and sell products that
                preserve local knowledge and increase incomes.
              </p>
              <div
                style={{
                  marginTop: '1rem',
                  display: 'flex',
                  gap: '0.5rem',
                  flexWrap: 'wrap'
                }}
              >
                <span className="tag">Farmers list products</span>
                <span className="tag">Buyers discover unique goods</span>
                <span className="tag">Admins maintain trust & safety</span>
              </div>
            </div>
            {!currentUser && <LoginForm onAuthenticated={setCurrentUser} />}
          </section>

          <section>
            {currentUser ? (
              currentUser.role === 'FARMER' ? (
                <FarmerDashboard farmer={currentUser} />
              ) : currentUser.role === 'BUYER' ? (
                <BuyerDashboard buyer={currentUser} />
              ) : (
                <AdminDashboard />
              )
            ) : (
              <div className="card">
                <h3>How it works</h3>
                <ul className="text-muted">
                  <li>Farmers register, describe their farms, and list value-added products.</li>
                  <li>Buyers browse by crop, value-add type, and region.</li>
                  <li>
                    The platform captures orders, feedback, and creates a transparent relationship
                    between rural producers and global markets.
                  </li>
                </ul>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;
