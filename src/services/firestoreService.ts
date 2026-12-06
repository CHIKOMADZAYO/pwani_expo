import { User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { DestinationName } from '../data/boats';
import { db, handleFirestoreError, OperationType } from '../firebase';

export interface StoredBooking {
  id: string;
  reference: string;
  userId: string;
  boatId: string;
  boatTitle: string;
  location: string;
  date: string;
  departureTime: string;
  guests: number;
  totalPrice: number;
  depositAmount: number;
  paymentMethod: 'mpesa_deposit' | 'pay_at_pier';
  paymentStatus: 'deposit_confirmed' | 'pending_payment_verification' | 'pending_pier_payment';
  mpesaCode?: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  notes?: string;
  captainMessage?: string;
  operatorName: string;
  status: 'requested' | 'confirmed' | 'cancelled';
  createdAtMs: number;
}

export async function ensureUserProfile(user: User): Promise<void> {
  const path = `users/${user.uid}`;
  try {
    const displayName = (user.displayName || user.email?.split('@')[0] || 'Coastal Traveller').slice(0, 100);
    const email = (user.email || 'traveller@pwanigo.co.ke').slice(0, 160);
    await setDoc(
      doc(db, 'users', user.uid),
      {
        uid: user.uid,
        displayName,
        email,
        createdAt: serverTimestamp(),
      },
      { merge: false }
    );
  } catch (error) {
    // If profile already exists, update only displayName and email
    try {
      const displayName = (user.displayName || user.email?.split('@')[0] || 'Coastal Traveller').slice(0, 100);
      const email = (user.email || 'traveller@pwanigo.co.ke').slice(0, 160);
      await updateDoc(doc(db, 'users', user.uid), {
        displayName,
        email,
      });
    } catch {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }
}

export function subscribeUserBookings(
  uid: string,
  onData: (bookings: StoredBooking[]) => void,
  onError?: (err: unknown) => void
) {
  const path = 'bookings';
  const q = query(
    collection(db, path),
    where('userId', '==', uid),
    limit(50)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const list: StoredBooking[] = snapshot.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
        return {
          id: d.id,
          reference: String(data.reference || ''),
          userId: String(data.userId || ''),
          boatId: String(data.boatId || ''),
          boatTitle: String(data.boatTitle || ''),
          location: String(data.location || ''),
          date: String(data.date || ''),
          departureTime: String(data.departureTime || ''),
          guests: Number(data.guests || 1),
          totalPrice: Number(data.totalPrice || 0),
          depositAmount: Number(data.depositAmount || 0),
          paymentMethod: data.paymentMethod === 'mpesa_deposit' ? 'mpesa_deposit' : 'pay_at_pier',
          paymentStatus:
            data.paymentStatus === 'deposit_confirmed'
              ? 'deposit_confirmed'
              : data.paymentStatus === 'pending_payment_verification'
                ? 'pending_payment_verification'
              : 'pending_pier_payment',
          mpesaCode: data.mpesaCode ? String(data.mpesaCode) : undefined,
          guestName: String(data.guestName || ''),
          guestPhone: String(data.guestPhone || ''),
          guestEmail: String(data.guestEmail || ''),
          notes: data.notes ? String(data.notes) : undefined,
          captainMessage: data.captainMessage ? String(data.captainMessage) : undefined,
          operatorName: String(data.operatorName || ''),
          status:
            data.status === 'confirmed'
              ? 'confirmed'
              : data.status === 'cancelled'
                ? 'cancelled'
                : 'requested',
          createdAtMs: ts,
        };
      });
      list.sort((a, b) => b.createdAtMs - a.createdAtMs);
      onData(list);
    },
    (error) => {
      if (onError) onError(error);
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export function subscribeUserFavorites(
  uid: string,
  onData: (boatIds: string[]) => void,
  onError?: (err: unknown) => void
) {
  const path = `users/${uid}/favorites`;
  const q = query(collection(db, path), limit(50));
  return onSnapshot(
    q,
    (snapshot) => {
      onData(snapshot.docs.map((d) => d.id));
    },
    (error) => {
      if (onError) onError(error);
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function toggleFavoriteBoat(
  uid: string,
  boatId: string,
  boatTitle: string,
  isCurrentlyFavorite: boolean
): Promise<void> {
  const path = `users/${uid}/favorites/${boatId}`;
  try {
    const ref = doc(db, 'users', uid, 'favorites', boatId);
    if (isCurrentlyFavorite) {
      await deleteDoc(ref);
    } else {
      await setDoc(ref, {
        userId: uid,
        boatId: boatId.slice(0, 80),
        boatTitle: boatTitle.slice(0, 140),
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface CreateBookingPayload {
  userId: string;
  reference: string;
  boatId: string;
  boatTitle: string;
  location: string;
  date: string;
  departureTime: string;
  guests: number;
  totalPrice: number;
  depositAmount: number;
  paymentMethod: 'mpesa_deposit' | 'pay_at_pier';
  paymentStatus: 'pending_payment_verification' | 'pending_pier_payment';
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  notes?: string;
  operatorName: string;
  status: 'requested';
}

export async function createBookingRecord(payload: CreateBookingPayload): Promise<void> {
  const docId = `${payload.reference}_${Date.now()}`;
  const path = `bookings/${docId}`;
  try {
    const data: Record<string, unknown> = {
      reference: payload.reference.slice(0, 24),
      userId: payload.userId,
      boatId: payload.boatId.slice(0, 80),
      boatTitle: payload.boatTitle.slice(0, 140),
      location: payload.location.slice(0, 80),
      date: payload.date.slice(0, 10),
      departureTime: payload.departureTime.slice(0, 80),
      guests: payload.guests,
      totalPrice: payload.totalPrice,
      depositAmount: payload.depositAmount,
      paymentMethod: payload.paymentMethod,
      paymentStatus: payload.paymentStatus,
      guestName: payload.guestName.slice(0, 100),
      guestPhone: payload.guestPhone.slice(0, 30),
      guestEmail: payload.guestEmail.slice(0, 160),
      operatorName: payload.operatorName.slice(0, 120),
      status: payload.status,
      createdAt: serverTimestamp(),
    };
    if (payload.notes && payload.notes.trim()) {
      data.notes = payload.notes.trim().slice(0, 400);
    }
    await setDoc(doc(db, 'bookings', docId), data);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function sendCaptainMessage(
  bookingId: string,
  message: string
): Promise<void> {
  const path = `bookings/${bookingId}`;
  try {
    await updateDoc(doc(db, 'bookings', bookingId), {
      captainMessage: message.trim().slice(0, 400),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function cancelBookingRecord(bookingId: string): Promise<void> {
  const path = `bookings/${bookingId}`;
  try {
    await updateDoc(doc(db, 'bookings', bookingId), {
      status: 'cancelled',
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function submitProviderApplication(
  userId: string,
  businessName: string,
  location: DestinationName,
  contactInfo: string
): Promise<void> {
  const docId = `prov_${userId}_${Date.now()}`;
  const path = `providerApplications/${docId}`;
  try {
    await setDoc(doc(db, 'providerApplications', docId), {
      userId,
      businessName: businessName.trim().slice(0, 120),
      location,
      contactInfo: contactInfo.trim().slice(0, 120),
      status: 'submitted',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitGuideInquiry(
  userId: string,
  guideId: string,
  guideName: string,
  destination: DestinationName
): Promise<void> {
  const docId = `guide_${userId}_${guideId}_${Date.now()}`;
  const path = `guideInquiries/${docId}`;
  try {
    await setDoc(doc(db, 'guideInquiries', docId), {
      userId,
      guideId: guideId.slice(0, 80),
      guideName: guideName.slice(0, 100),
      destination,
      status: 'sent',
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
