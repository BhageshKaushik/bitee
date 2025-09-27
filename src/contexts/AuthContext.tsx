import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../api/supabase';
import { Session } from '@supabase/supabase-js';
import { User, UserRole } from '../types';

interface AuthContextType {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

const mapProfileDataToUser = (profileData: any, roleData: any): User | null => {
  if (!profileData) return null;

  const baseUser = {
    id: profileData.id,
    email: profileData.email,
    fullName: profileData.full_name,
    role: profileData.role as UserRole,
    avatarUrl: profileData.avatar_url,
    createdAt: profileData.created_at,
    updatedAt: profileData.updated_at,
  };

  if (!roleData) return baseUser as User;

  switch (baseUser.role) {
    case 'provider':
      return {
        ...baseUser,
        role: 'provider',
        institutionName: roleData.institution_name,
        institutionAddress: roleData.institution_address,
        contactPhone: roleData.contact_phone,
        foodServiceType: roleData.food_service_type,
        capacity: roleData.capacity,
        operatingHours: roleData.operating_hours,
      };
    case 'student':
      return {
        ...baseUser,
        role: 'student',
        studentId: roleData.student_id,
        institution: roleData.institution,
        course: roleData.course,
        year: roleData.year,
      };
    case 'consumer':
      return {
        ...baseUser,
        role: 'consumer',
        organizationName: roleData.organization_name,
        organizationType: roleData.organization_type,
        processingCapacity: roleData.processing_capacity,
        acceptedWasteTypes: roleData.accepted_waste_types,
        location: roleData.location,
        certificationDetails: roleData.certification_details,
      };
    default:
      return baseUser as User;
  }
};

const fetchWithRetry = async <T,>(
  fn: () => Promise<T>,
  retries = 3,
  delay = 500,
  checkError: (e: any) => boolean = (e) => e.code === 'PGRST116'
): Promise<T> => {
  let lastError: any;
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (checkError(error) && i < retries - 1) {
        console.log(`Operation failed, retrying... (${i + 1}/${retries})`);
        await new Promise(res => setTimeout(res, delay * (i + 1))); // exponential backoff
      } else {
        throw error;
      }
    }
  }
  throw lastError;
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      // Let the user fetching logic handle the final loading state
    };

    getInitialSession();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(true); // Start loading on any auth change
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const fetchAndSetUser = async () => {
      if (session?.user) {
        try {
          const profileData = await fetchWithRetry(async () => {
            const { data, error } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .single();
            if (error) throw error;
            return data;
          });

          if (!profileData) {
            throw new Error('Profile not found for user after retries.');
          }

          let roleData = null;
          if (profileData.role) {
            const roleTable = `${profileData.role}s`;
            try {
                const { data, error } = await supabase
                  .from(roleTable)
                  .select('*')
                  .eq('id', profileData.id)
                  .single();

                if (error && error.code !== 'PGRST116') {
                    throw error;
                }
                roleData = data;
            } catch(roleError) {
                console.warn(`Could not fetch role-specific data from ${roleTable}:`, roleError);
            }
          }
          
          const fullUserProfile = mapProfileDataToUser(profileData, roleData);
          setUser(fullUserProfile);

        } catch (error) {
          console.error('CRITICAL: Error fetching user profile. Signing out.', error);
          await supabase.auth.signOut();
          setUser(null);
        } finally {
          setLoading(false);
        }
      } else {
        setUser(null);
        setLoading(false);
      }
    };

    fetchAndSetUser();
  }, [session]);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
  };

  const value = {
    session,
    user,
    loading,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
