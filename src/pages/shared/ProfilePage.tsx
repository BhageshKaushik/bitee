import React from 'react';
import Card from '../../components/ui/Card';
import { useAuth } from '../../hooks/useAuth';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ProfilePage: React.FC = () => {
  const { user, signOut } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Profile Settings</h1>
      <Card padding="lg">
        <div className="space-y-6">
            <Input label="Full Name" defaultValue={user.fullName} />
            <Input label="Email" defaultValue={user.email} disabled />
            <Input label="Role" defaultValue={user.role.charAt(0).toUpperCase() + user.role.slice(1)} disabled />
            <div className="pt-4 border-t">
                <Button onClick={signOut} variant="primary">Save Changes</Button>
            </div>
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;
