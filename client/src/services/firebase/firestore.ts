import { getFirestore } from 'firebase/firestore';
import { getFirebaseApp } from './app';

export const getFirebaseFirestore = () => getFirestore(getFirebaseApp());
