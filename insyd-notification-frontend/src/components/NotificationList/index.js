import React, { useState, useEffect } from 'react';

const NotificationList = ({ userId }) => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        let interval;

        const fetchNotifications = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/notifications/${userId}`);
            if (!response.ok) throw new Error('Failed to fetch notifications');
                const data = await response.json();
            if (isMounted) {
                setNotifications(data);
                setLoading(false);
            }
        } catch (error) {
            console.error('Error fetching notifications:', error);
        }
        };

        fetchNotifications(); // initial fetch
        interval = setInterval(fetchNotifications, 5000);

        return () => {
        isMounted = false;
        clearInterval(interval);
        };
    }, [userId]); // runs only when userId changes

    // Function to mark a notification as read
    const markAsRead = async (notificationId) => {
        try {
        await fetch(`http://localhost:5000/api/notifications/${notificationId}/read`, {
            method: 'PATCH',
        });
        setNotifications((prev) =>
            prev.map((n) =>
            n.notificationId === notificationId ? { ...n, status: 'read' } : n
            )
        );
        } catch (error) {
            console.error('Failed to mark notification as read:', error);
        }
    };

    if (loading) return <div>Loading notifications...</div>;

    return (
        <div>
            <h2>Notifications for {userId}</h2>
            {notifications.length === 0 ? (
                <p>No notifications</p>
            ) : (
                <ul>
                {notifications.map((n) => (
                    <li
                    key={n.notificationId}
                    onClick={() => markAsRead(n.notificationId)}
                    style={{
                        padding: '10px',
                        borderBottom: '1px solid #ccc',
                        cursor: 'pointer',
                        backgroundColor: n.status === 'unread' ? '#f0f8ff' : '#fff',
                    }}
                    >
                    <div>{n.content}</div>
                    <div style={{ fontSize: '0.8em', color: '#666' }}>
                        {new Date(n.timestamp).toLocaleString()} - {n.status}
                    </div>
                    </li>
                ))}
                </ul>
            )}
        </div>
    );
};

export default NotificationList;
