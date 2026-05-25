-- US003: Login validation - validate credentials and return Role
SELECT Role, User_ID, Password
FROM tbl_UserProfile
WHERE User_ID = 'USR0001'
  AND Password = 'Rahul@123';

-- US005: Retrieve user information based on User_ID
SELECT User_ID, FullName, Rec_Address, Email, MobileNumber
FROM tbl_UserProfile
WHERE User_ID = 'USR0001';

-- US006: Insert a new booking record
INSERT INTO tbl_Booking (
    Booking_ID, User_ID, Rec_Name, Rec_Address, Rec_Pin, Rec_Mobile,
    Par_Weight_Gram, Par_Contents_Description, Par_Delivery_Type,
    Par_Packing_Preference, Par_PickupTime, Par_DropoffTime,
    Par_ServiceCost, Par_PaymentTime, Booking_Date, Par_Status
)
VALUES (
    '784512369874', 'USR0001', 'Vikram Singh',
    '34 Nehru Place, New Delhi 110019', '110019', '9654321870',
    750, 'Books and Documents', 'Express', 'Standard Packaging',
    '2026-04-28 10:00:00', '2026-04-30 18:00:00',
    150.00, '2026-04-28 09:30:00', CURRENT_TIMESTAMP, 'Booked'
);

-- US007: Retrieve invoice details based on Booking_ID
SELECT Booking_ID, Rec_Name, Rec_Address, Rec_Pin, Rec_Mobile,
    Par_Weight_Gram, Par_Contents_Description, Par_Delivery_Type,
    Par_Packing_Preference, Par_PickupTime, Par_DropoffTime,
    Par_ServiceCost, Par_PaymentTime
FROM tbl_Booking
WHERE Booking_ID = '784512369874';

-- US008: Retrieve latest 10 bookings by a user sorted descending
SELECT TOP 10 b.Booking_ID, u.FullName, u.Rec_Address, b.Rec_Name,
    b.Rec_Address, b.Booking_Date, b.Par_Status
FROM tbl_Booking b
INNER JOIN tbl_UserProfile u ON b.User_ID = u.User_ID
WHERE b.User_ID = 'USR0001'
ORDER BY b.Booking_Date DESC;

-- US009: Retrieve booking details with pickup/dropoff based on Booking ID
SELECT b.Booking_ID, u.FullName, u.Rec_Address, b.Rec_Name,
    b.Rec_Address, b.Booking_Date, b.Par_Status, b.Par_PickupTime, b.Par_DropoffTime
FROM tbl_Booking b
INNER JOIN tbl_UserProfile u ON b.User_ID = u.User_ID
WHERE b.Booking_ID = '784512369874';

-- US010: Update pickup and dropoff time based on Booking ID
UPDATE tbl_Booking
SET Par_PickupTime = '2026-05-10 09:00:00',
    Par_DropoffTime = '2026-05-12 17:00:00'
WHERE Booking_ID = '784512369874';

-- US011: Retrieve delivery status based on Booking ID
SELECT b.Booking_ID, u.FullName, u.Rec_Address, b.Rec_Name,
    b.Rec_Address, b.Booking_Date, b.Par_Status
FROM tbl_Booking b
INNER JOIN tbl_UserProfile u ON b.User_ID = u.User_ID
WHERE b.Booking_ID = '784512369874';

-- US012: Update delivery status based on Booking ID
UPDATE tbl_Booking
SET Par_Status = 'In Transit'
WHERE Booking_ID = '784512369874';

-- US013: Retrieve booking history for a specific customer
SELECT b.User_ID, b.Booking_ID, b.Booking_Date, b.Rec_Name,
    b.Rec_Address, b.Par_ServiceCost, b.Par_Status
FROM tbl_Booking b
WHERE b.User_ID = 'USR0001'
ORDER BY b.Booking_Date DESC;

-- US014: Retrieve booking history by Customer ID and Date Range
SELECT b.User_ID, b.Booking_ID, b.Booking_Date, b.Rec_Name,
    b.Rec_Address, b.Par_ServiceCost, b.Par_Status
FROM tbl_Booking b
WHERE b.User_ID = 'USR0001'
  AND b.Booking_Date BETWEEN '2026-04-01' AND '2026-05-31'
ORDER BY b.Booking_Date DESC;
