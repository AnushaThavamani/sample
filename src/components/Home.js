import React from 'react';
import { useAuth } from './AuthContext';
import Products from './Products';

const Home = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1>Welcome to E-Commerce</h1>
      {user ? (
        <p>Hello, {user.name}! You are logged in.</p>
      ) : (
        <p>Please login or register to access more features.</p>
      )}
      <Products />
    </div>
  );
};

export default Home;