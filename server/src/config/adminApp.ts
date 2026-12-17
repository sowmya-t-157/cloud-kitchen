import { App, getApps, initializeApp } from 'firebase-admin/app';

export const getAdminApp = (): App => (getApps().length > 0 ? getApps()[0] : initializeApp());
