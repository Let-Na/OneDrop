import { Timestamp } from 'firebase/firestore';

export type TransferType = 'text' | 'file';

export interface Transfer {
  id: string;
  content: string;
  type: TransferType;
  createdAt: Timestamp;
  senderId: string;
  fileName?: string;
  fileType?: string;
  fileSize?: number;
  senderDeviceId?: string;
}

export interface UserProfile {
  displayName: string;
  photoURL: string;
  updatedAt: Timestamp;
}
