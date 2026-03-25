// ============================================================================
// Firebase Firestore — Generic typed CRUD operations
// ============================================================================

import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  serverTimestamp,
  onSnapshot,
  type DocumentData,
  type QueryConstraint,
  type DocumentReference,
  type Unsubscribe,
  type WhereFilterOp,
  type OrderByDirection,
  type DocumentSnapshot,
} from 'firebase/firestore';
import { db } from './config';

/** Get a single document by ID */
export async function getDocument<T>(collectionName: string, docId: string): Promise<T | null> {
  const docRef = doc(db, collectionName, docId);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) return null;
  return { id: docSnap.id, ...docSnap.data() } as T;
}

/** Get all documents from a collection with optional constraints */
export async function getDocuments<T>(
  collectionName: string,
  constraints: QueryConstraint[] = []
): Promise<T[]> {
  const q = query(collection(db, collectionName), ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
}

/** Get documents from a subcollection */
export async function getSubcollectionDocuments<T>(
  parentCollection: string,
  parentId: string,
  subcollection: string,
  constraints: QueryConstraint[] = []
): Promise<T[]> {
  const q = query(
    collection(db, parentCollection, parentId, subcollection),
    ...constraints
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
}

/** Add a new document to a collection */
export async function addDocument<T extends DocumentData>(
  collectionName: string,
  data: T
): Promise<string> {
  const docRef = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

/** Add a document to a subcollection */
export async function addSubcollectionDocument<T extends DocumentData>(
  parentCollection: string,
  parentId: string,
  subcollection: string,
  data: T
): Promise<string> {
  const docRef = await addDoc(
    collection(db, parentCollection, parentId, subcollection),
    { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }
  );
  return docRef.id;
}

/** Set a document with a specific ID */
export async function setDocument<T extends DocumentData>(
  collectionName: string,
  docId: string,
  data: T,
  merge: boolean = true
): Promise<void> {
  const docRef = doc(db, collectionName, docId);
  if (merge) {
    await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
  } else {
    const { setDoc } = await import('firebase/firestore');
    await setDoc(docRef, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  }
}

/** Update specific fields in a document */
export async function updateDocument(
  collectionName: string,
  docId: string,
  data: Partial<DocumentData>
): Promise<void> {
  const docRef = doc(db, collectionName, docId);
  await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
}

/** Update a document in a subcollection */
export async function updateSubcollectionDocument(
  parentCollection: string,
  parentId: string,
  subcollection: string,
  docId: string,
  data: Partial<DocumentData>
): Promise<void> {
  const docRef = doc(db, parentCollection, parentId, subcollection, docId);
  await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
}

/** Delete a document */
export async function removeDocument(collectionName: string, docId: string): Promise<void> {
  const docRef = doc(db, collectionName, docId);
  await deleteDoc(docRef);
}

/** Subscribe to real-time updates on a document */
export function subscribeToDocument<T>(
  collectionName: string,
  docId: string,
  callback: (data: T | null) => void
): Unsubscribe {
  const docRef = doc(db, collectionName, docId);
  return onSnapshot(docRef, (snapshot) => {
    if (!snapshot.exists()) {
      callback(null);
      return;
    }
    callback({ id: snapshot.id, ...snapshot.data() } as T);
  });
}

/** Subscribe to real-time updates on a collection */
export function subscribeToCollection<T>(
  collectionName: string,
  constraints: QueryConstraint[],
  callback: (data: T[]) => void
): Unsubscribe {
  const q = query(collection(db, collectionName), ...constraints);
  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
    callback(data);
  });
}

/** Subscribe to real-time updates on a subcollection */
export function subscribeToSubcollection<T>(
  parentCollection: string,
  parentId: string,
  subcollection: string,
  constraints: QueryConstraint[],
  callback: (data: T[]) => void
): Unsubscribe {
  const q = query(
    collection(db, parentCollection, parentId, subcollection),
    ...constraints
  );
  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as T);
    callback(data);
  });
}

/** Build a document reference */
export function getDocRef(collectionName: string, docId: string): DocumentReference {
  return doc(db, collectionName, docId);
}

/** Re-export Firestore query helpers for convenience */
export { where, orderBy, limit, startAfter, serverTimestamp, query, collection };
