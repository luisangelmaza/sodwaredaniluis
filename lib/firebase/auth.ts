// ============================================================================
// Firebase Auth — Client-side authentication utilities
// ============================================================================

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  updateProfile,
  type User as FirebaseUser,
  type UserCredential,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './config';
import type { User, RegisterData, UserRole } from '@/types';

/** Sign in with email and password */
export async function signIn(email: string, password: string): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password);
}

/** Register a new user and create Firestore profile */
export async function signUp(data: RegisterData): Promise<UserCredential> {
  const credential = await createUserWithEmailAndPassword(auth, data.email, data.password);

  await updateProfile(credential.user, {
    displayName: `${data.nombre} ${data.apellido}`,
  });

  const userDoc: Omit<User, 'id'> = {
    email: data.email,
    nombre: data.nombre,
    apellido: data.apellido,
    role: data.role,
    plan: 'basico',
    avatarUrl: null,
    telefono: data.telefono ?? null,
    activo: true,
    createdAt: serverTimestamp() as User['createdAt'],
    updatedAt: serverTimestamp() as User['updatedAt'],
  };

  await setDoc(doc(db, 'users', credential.user.uid), userDoc);

  if (data.role === 'consultor') {
    await setDoc(doc(db, 'consultores', credential.user.uid), {
      userId: credential.user.uid,
      nombre: data.nombre,
      apellido: data.apellido,
      email: data.email,
      telefono: data.telefono ?? '',
      licenciaSST: null,
      plan: 'basico',
      maxEmpresas: 5,
      empresasActivas: 0,
      configuracion: {
        notificacionesEmail: true,
        notificacionesPush: true,
        idioma: 'es',
        zonaHoraria: 'America/Bogota',
      },
      branding: {
        logoUrl: null,
        colorPrimario: '#1E40AF',
        colorSecundario: '#3B82F6',
        nombreComercial: null,
      },
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  return credential;
}

/** Sign out the current user */
export async function signOut(): Promise<void> {
  return firebaseSignOut(auth);
}

/** Send password reset email */
export async function resetPassword(email: string): Promise<void> {
  return sendPasswordResetEmail(auth, email);
}

/** Get the current Firebase Auth user */
export function getCurrentFirebaseUser(): FirebaseUser | null {
  return auth.currentUser;
}

/** Get the user profile from Firestore */
export async function getUserProfile(userId: string): Promise<User | null> {
  const userDoc = await getDoc(doc(db, 'users', userId));
  if (!userDoc.exists()) return null;
  return { id: userDoc.id, ...userDoc.data() } as User;
}

/** Get the user role from Firestore */
export async function getUserRole(userId: string): Promise<UserRole | null> {
  const profile = await getUserProfile(userId);
  return profile?.role ?? null;
}

/** Subscribe to auth state changes */
export function onAuthChange(callback: (user: FirebaseUser | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}
