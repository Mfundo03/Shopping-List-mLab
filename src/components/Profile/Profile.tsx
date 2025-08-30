import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../app/store';

const Profile: React.FC = () => {
    const user = useSelector((state: RootState) => state.auth.user);

    return (
        <div className="profile">
            {user ? (
                <>
                    <h2>Profile</h2>
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                </>
            ) : (
                <p>Please log in to view your profile.</p>
            )}
        </div>
    );
};

export default Profile;