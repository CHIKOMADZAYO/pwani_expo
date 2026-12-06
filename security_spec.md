# PwaniGo Firestore Security Specification

## 1. Data Invariants
1. Every user profile under `/users/{userId}` can only be read or written by the authenticated user whose `request.auth.uid == userId` and `request.auth.token.email_verified == true`.
2. Every favorite under `/users/{userId}/favorites/{boatId}` requires the parent `/users/{userId}` owner identity, matching `userId == request.auth.uid`, valid `boatId`, and `createdAt == request.time`.
3. Every booking under `/bookings/{bookingId}` can only be created, read, listed, or updated by the owning user (`userId == request.auth.uid`), with strict field validation (`totalPrice >= 0`, `guests >= 1 && guests <= 30`, valid `paymentMethod`, valid `date`, `createdAt == request.time`), and once `status == 'cancelled'`, no further updates are permitted.
4. Every provider application and guide inquiry is strictly owned by `request.auth.uid` and only readable/creatable by its owner.
5. Default-deny catch-all rule (`match /{document=**}`) blocks all unmapped paths.

## 2. Adversarial Payloads Tested ("Dirty Dozen")
1. Unauthenticated read/write to `/bookings/test1` -> DENIED
2. Unverified email write to `/users/uid1` -> DENIED
3. Cross-user booking creation (`userId: "victim_uid"` while signed in as `"attacker_uid"`) -> DENIED
4. Shadow field injection (`isAdmin: true`, `verified: true`) on booking creation -> DENIED
5. Oversized string (`boatTitle` > 140 chars or document ID > 128 chars) -> DENIED
6. Invalid ID characters (`../escape` or spaces in `{bookingId}`) -> DENIED
7. Client-forged `createdAt` timestamp (`createdAt != request.time`) -> DENIED
8. Cross-user `list` query on `/bookings` without `where('userId', '==', uid)` -> DENIED
9. Cross-user `get` on `/users/{otherUid}/favorites/{boatId}` -> DENIED
10. Update attempting to mutate immutable `userId` or `createdAt` on `/bookings/{bookingId}` -> DENIED
11. Update attempting to modify a booking after terminal `status == 'cancelled'` -> DENIED
12. Write to undeclared collection `/admins/{uid}` -> DENIED
