// import { signIn, signOut } from '@/auth';
import { signIn, signOut } from 'next-auth/react';

export const login = async (nik, password) => {
  // await signIn('credentials', { redirectTo: '/dashboard', nik, password });
  const result = await signIn('credentials', { redirect: false, nik, password });
  if (result?.ok) {
    // If login was successful, manually handle redirect
    window.location.href = '/dashboard'; 
  } else {
    // Handle login failure
    console.error('Login failed');
    // You can also show an error message if needed
  }
};

export const logout = async () => {
  await signOut('credentials', { redirectTo: '/' });
};
