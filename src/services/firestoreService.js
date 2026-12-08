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
import { db, handleFirestoreError, OperationType } from '../firebase';

function ensureUserProfile(user) {
  const path = `users/${user.uid}`;
  const displayName = (user.displayName || (user.email || '').split('@')[0] || 'Coastal Traveller').slice(0, 100);
  const email = (user.email || 'traveller@pwanigo.co.ke').slice(0, 160);
  return setDoc(
    doc(db, 'users', user.uid),
    {
      uid: user.uid,
      displayName,
      email,
      createdAt: serverTimestamp(),
    },
    { merge: false }
  ).catch((error) => {
    try {
      const displayName = (user.displayName || (user.email || '').split('@')[0] || 'Coastal Traveller').slice(0, 100);
      const email = (user.email || 'traveller@pwanigo.co.ke').slice(0, 160);
      return updateDoc(doc(db, 'users', user.uid), {
        displayName,
        email,
      });
    } catch {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  });
}

function subscribeUserBookings(uid, onData, onError) {
  const path = 'bookings';
  const q = query(
    collection(db, path),
    where('userId', '==', uid),
    limit(50)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs.map((d) => {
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
            data.paymentStatus === 'pending_pier_payment'
              ? 'pending_pier_payment'
              : 'pending_payment_verification',
          guestName: String(data.guestName || ''),
          guestPhone: String(data.guestPhone || ''),
          guestEmail: String(data.guestEmail || ''),
          notes: data.notes ? String(data.notes) : undefined,
          captainMessage: data.captainMessage ? String(data.captainMessage) : undefined,
          operatorName: String(data.operatorName || ''),
          status:
            data.status === 'cancelled'
              ? 'cancelled'
              : data.paymentStatus === 'deposit_confirmed'
                ? 'requested'
                : data.status === 'confirmed'
                  ? 'confirmed'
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

function subscribeUserFavorites(uid, onData, onError) {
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

async function toggleFavoriteBoat(uid, boatId, boatTitle, isCurrentlyFavorite) {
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

async function createBookingRecord(payload) {
  const docId = `${payload.reference}_${Date.now()}`;
  const path = `bookings/${docId}`;
  try {
    const data = {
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
      status: 'requested',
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

async function sendCaptainMessage(bookingId, message) {
  const path = `bookings/${bookingId}`;
  try {
    await updateDoc(doc(db, 'bookings', bookingId), {
      captainMessage: message.trim().slice(0, 400),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

async function cancelBookingRecord(bookingId) {
  const path = `bookings/${bookingId}`;
  try {
    await updateDoc(doc(db, 'bookings', bookingId), {
      status: 'cancelled',
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

async function submitProviderApplication(userId, businessName, location, contactInfo) {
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

async function submitGuideInquiry(userId, guideId, guideName, destination) {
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

export {
  ensureUserProfile,
  subscribeUserBookings,
  subscribeUserFavorites,
  toggleFavoriteBoat,
  createBookingRecord,
  sendCaptainMessage,
  cancelBookingRecord,
  submitProviderApplication,
  submitGuideInquiry,
};
