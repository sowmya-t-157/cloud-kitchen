import { getFirestore } from 'firebase-admin/firestore';
import { getAdminApp } from './adminApp';

export const getDb = () => getFirestore(getAdminApp());
