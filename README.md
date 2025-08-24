# Insyd Notification System POC

## Overview
The **Insyd Notification System** is a proof-of-concept application that demonstrates a scalable notification system for a social platform. It uses **React** for the frontend, **Node.js/Express** for the backend, **MongoDB** for data storage, and implements a polling mechanism for real-time updates.

---

## How It Works

### Architecture
The system follows a client-server architecture with the following components:

- **React Frontend**: User interface for viewing notifications and triggering events  
- **Express Backend**: REST API server that handles business logic  
- **MongoDB Database**: Persistent storage for users, events, and notifications  
- **In-Memory Queue**: Temporary storage for events awaiting processing  

### Data Flow

#### Event Creation
1. User interacts with the frontend to trigger an event (like, comment, follow)  
2. Frontend sends a `POST` request to `/api/events`  
3. Backend validates the request and stores the event in MongoDB  
4. Event is added to an in-memory queue for processing  

#### Event Processing
1. A background process checks the queue every second  
2. For each event, it generates an appropriate notification  
3. Notification is stored in MongoDB with the recipient's user ID  
4. System checks user preferences before creating notifications  

#### Notification Retrieval
1. Frontend periodically polls the backend (every 5 seconds)  
2. `GET` request to `/api/notifications/:userId` retrieves user's notifications  
3. Notifications are displayed in the UI with read/unread status  

#### User Management
- Users can be created via the frontend interface  
- Notification preferences are stored and respected during event processing  

---

## Setup Instructions

### Prerequisites
- **Node.js** (v14 or higher)  
- **MongoDB** (local installation or MongoDB Atlas account)  
- **Git**  

### Backend Setup
```bash
cd insyd-notification-backend
npm install
```

### Start the backend server
```bash
npm run dev
```
### Frontend Setup
```bash
cd insyd-notification-frontend
npm install
```

### Start the frontend application:
```bash
npm start
```
### Database Setup

#### Local MongoDB:

- Install MongoDB Community Edition

- Start the MongoDB service

- The application will automatically create the database and collections

## Usage Guide

### Creating Users
1. Open the application in your browser: [http://localhost:3000](http://localhost:3000)  
2. Click on **Manage Users**  
3. Fill in the user details and preferences  
4. Click **Create User**  

---

### Triggering Events
1. Click on **Trigger Event**  
2. Select the event type (like, comment, follow)  
3. Enter the **source user ID** (who performed the action)  
4. Enter the **target user ID** (who will receive the notification)  
5. Add any additional data in **JSON format** (optional)  
6. Click **Trigger Event**  

Example JSON for additional data:
```json
{
  "postId": "post123",
  "comment": "Nice post!"
}
```
### Viewing Notifications
1. Click on **View Notifications** in the application.  
2. Enter the **user ID** in the input field.  
3. Notifications will automatically refresh every 5 seconds.  
4. **Unread notifications** are highlighted with a light blue background.  

#### Example Notification Display

| Status   | Type    | Content                       |
|----------|--------|--------------------------------|
| Unread   | Like    | User `user123` liked your post |
| Read     | Comment | User `user456` commented: Nice! |
