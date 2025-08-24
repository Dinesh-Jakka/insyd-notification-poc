import React, { useState } from 'react';

const EventTrigger = () => {
  const [formData, setFormData] = useState({
    type: 'like',
    sourceUserId: 'user2',
    targetUserId: 'user1',
    data: '{}'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          data: JSON.parse(formData.data || '{}')
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to create event');
      }
      
      alert('Event created successfully!');
    } catch (error) {
      console.error('Error creating event:', error);
      alert('Error creating event');
    }
  };

  return (
    <div>
      <h2>Trigger Event</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Type:</label>
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="like">Like</option>
            <option value="comment">Comment</option>
            <option value="follow">Follow</option>
          </select>
        </div>
        <div>
          <label>Source User ID:</label>
          <input 
            type="text" 
            name="sourceUserId" 
            value={formData.sourceUserId} 
            onChange={handleChange} 
          />
        </div>
        <div>
          <label>Target User ID:</label>
          <input 
            type="text" 
            name="targetUserId" 
            value={formData.targetUserId} 
            onChange={handleChange} 
          />
        </div>
        <div>
          <label>Data (JSON):</label>
          <textarea 
            name="data" 
            value={formData.data} 
            onChange={handleChange} 
            rows={3}
          />
        </div>
        <button type="submit">Trigger Event</button>
      </form>
    </div>
  );
};

export default EventTrigger;