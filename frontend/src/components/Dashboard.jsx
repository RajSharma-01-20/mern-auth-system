import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        const loggedInUser = localStorage.getItem('user');
        
        if (!token) {
            navigate('/login'); // Block unauthorized visitors
        } else if (loggedInUser) {
            setUser(JSON.parse(loggedInUser));
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.clear(); // Wipe session data
        navigate('/login');
    };

    return (
        <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px', textAlign: 'center', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h2>Welcome to Your Dashboard 🎉</h2>
            {user ? (
                <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '4px' }}>
                    <p><strong>Username:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                </div>
            ) : (
                <p>Loading user session...</p>
            )}
            <button onClick={handleLogout} style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: '#DC3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Logout
            </button>
        </div>
    );
};

export default Dashboard;
export { Dashboard };