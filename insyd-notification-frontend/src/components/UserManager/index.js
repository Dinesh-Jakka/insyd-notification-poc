import React, { useState } from 'react';

const UserManager = () => {
  const [formData, setFormData] = useState({
    userId: '',
    username: '',
    email: '',
    emailNotifications: true,
    pushNotifications: true,
    inAppNotifications: true
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userId: formData.userId,
          username: formData.username,
          email: formData.email,
          preferences: {
            emailNotifications: formData.emailNotifications,
            pushNotifications: formData.pushNotifications,
            inAppNotifications: formData.inAppNotifications
          }
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to create user');
      }
      
      alert('User created successfully!');
    } catch (error) {
      console.error('Error creating user:', error);
      alert('Error creating user');
    }
  };

  return (
    <div>
      <h2>Create User</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>User ID:</label>
          <input 
            type="text" 
            name="userId" 
            value={formData.userId} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div>
          <label>Username:</label>
          <input 
            type="text" 
            name="username" 
            value={formData.username} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div>
          <label>Email:</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div>
          <label>
            <input 
              type="checkbox" 
              name="emailNotifications" 
              checked={formData.emailNotifications} 
              onChange={handleChange} 
            />
            Email Notifications
          </label>
        </div>
        <div>
          <label>
            <input 
              type="checkbox" 
              name="pushNotifications" 
              checked={formData.pushNotifications} 
              onChange={handleChange} 
            />
            Push Notifications
          </label>
        </div>
        <div>
          <label>
            <input 
              type="checkbox" 
              name="inAppNotifications" 
              checked={formData.inAppNotifications} 
              onChange={handleChange} 
            />
            In-App Notifications
          </label>
        </div>
        <button type="submit">Create User</button>
      </form>
    </div>
  );
};

export default UserManager;