import { useState, useEffect } from 'react';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  addDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp 
} from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { db, auth, storage, handleFirestoreError, OperationType } from '../lib/firebase';
import { Transfer, TransferType } from '../types';

export function useTransfers() {
  const [transfers, setTransfers] = useState<Transfer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);

  useEffect(() => {
    if (!auth.currentUser) {
      setTransfers([]);
      setLoading(false);
      return;
    }

    const path = `users/${auth.currentUser.uid}/transfers`;
    const q = query(collection(db, path), orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Transfer[];
      setTransfers(docs);
      setLoading(false);
    }, (err) => {
      handleFirestoreError(err, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, [auth.currentUser]);

  const sendText = async (content: string) => {
    if (!auth.currentUser) return;
    const path = `users/${auth.currentUser.uid}/transfers`;
    try {
      await addDoc(collection(db, path), {
        content,
        type: 'text',
        createdAt: serverTimestamp(),
        senderId: auth.currentUser.uid,
        senderDeviceId: navigator.userAgent.substring(0, 50)
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const uploadFile = async (file: File) => {
    if (!auth.currentUser) return;
    const path = `users/${auth.currentUser.uid}/transfers`;
    
    try {
      setUploadProgress(0);
      const storagePath = `users/${auth.currentUser.uid}/${Date.now()}_${file.name}`;
      const storageRef = ref(storage, storagePath);
      
      const uploadTask = uploadBytesResumable(storageRef, file);

      return new Promise<void>((resolve, reject) => {
        uploadTask.on('state_changed', 
          (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            setUploadProgress(progress);
          }, 
          (err) => {
            console.error("Storage Error:", err);
            setError(err.message);
            setUploadProgress(null);
            reject(err);
          }, 
          async () => {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            await addDoc(collection(db, path), {
              content: downloadURL,
              type: 'file',
              fileName: file.name,
              fileType: file.type,
              fileSize: file.size,
              createdAt: serverTimestamp(),
              senderId: auth.currentUser!.uid,
              senderDeviceId: navigator.userAgent.substring(0, 50)
            });
            setUploadProgress(null);
            resolve();
          }
        );
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, path);
    }
  };

  const deleteTransfer = async (transferId: string) => {
    if (!auth.currentUser) return;
    const path = `users/${auth.currentUser.uid}/transfers/${transferId}`;
    try {
      await deleteDoc(doc(db, path));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  return { transfers, loading, error, uploadProgress, sendText, uploadFile, deleteTransfer };
}
