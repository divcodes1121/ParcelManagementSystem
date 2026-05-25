var PMS = PMS || {};

PMS.Storage = (function() {
    
    var KEYS = {
        USERS: 'pms_users',
        BOOKINGS: 'pms_bookings',
        SESSION: 'pms_session'
    };

    function generateUserId() {
        var users = getAll(KEYS.USERS);
        var maxNum = 0;
        users.forEach(function(u) {
            var num = parseInt(u.User_ID.replace('USR', ''));
            if (!isNaN(num) && num > maxNum) maxNum = num;
        });
        var next = maxNum + 1;
        return 'USR' + String(next).padStart(4, '0');
    }

    function generateBookingId() {
        var chars = '0123456789';
        var id = '';
        for (var i = 0; i < 12; i++) {
            id += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return id;
    }

    function getAll(key) {
        var data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    }

    function saveAll(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    function getUsers() {
        return getAll(KEYS.USERS);
    }

    function findUserById(userId) {
        var users = getUsers();
        for (var i = 0; i < users.length; i++) {
            if (users[i].User_ID === userId) return users[i];
        }
        return null;
    }

    function findUserByEmail(email) {
        var users = getUsers();
        for (var i = 0; i < users.length; i++) {
            if (users[i].Email === email) return users[i];
        }
        return null;
    }

    function addUser(userData) {
        var users = getUsers();
        userData.User_ID = generateUserId();
        users.push(userData);
        saveAll(KEYS.USERS, users);
        return userData;
    }

    function validateLogin(userId, password) {
        var user = findUserById(userId);
        if (!user) return { success: false, message: 'User ID does not exist.' };
        if (user.Password !== password) return { success: false, message: 'Incorrect password.' };
        return { success: true, user: user };
    }

    function setSession(user) {
        var session = {
            User_ID: user.User_ID,
            FullName: user.FullName,
            Role: user.Role
        };
        localStorage.setItem(KEYS.SESSION, JSON.stringify(session));
    }

    function getSession() {
        var data = localStorage.getItem(KEYS.SESSION);
        return data ? JSON.parse(data) : null;
    }

    function clearSession() {
        localStorage.removeItem(KEYS.SESSION);
    }

    function getBookings() {
        return getAll(KEYS.BOOKINGS);
    }

    function addBooking(bookingData) {
        var bookings = getBookings();
        bookingData.Booking_ID = generateBookingId();
        bookingData.Booking_Date = new Date().toISOString();
        if (!bookingData.Par_Status) {
            bookingData.Par_Status = 'Booked';
        }
        bookings.push(bookingData);
        saveAll(KEYS.BOOKINGS, bookings);
        return bookingData;
    }

    function getBookingById(bookingId) {
        var bookings = getBookings();
        for (var i = 0; i < bookings.length; i++) {
            if (bookings[i].Booking_ID === bookingId) return bookings[i];
        }
        return null;
    }

    function getBookingsByUser(userId) {
        var bookings = getBookings();
        var userBookings = [];
        for (var i = 0; i < bookings.length; i++) {
            if (bookings[i].User_ID === userId) {
                userBookings.push(bookings[i]);
            }
        }
        userBookings.sort(function(a, b) {
            return new Date(b.Booking_Date) - new Date(a.Booking_Date);
        });
        return userBookings;
    }

    function getLatestBookingsByUser(userId, limit) {
        var bookings = getBookingsByUser(userId);
        return bookings.slice(0, limit || 10);
    }

    function getBookingsByDateRange(userId, startDate, endDate) {
        var bookings = getBookings();
        var filtered = [];
        var start = new Date(startDate);
        var end = new Date(endDate);
        end.setHours(23, 59, 59, 999);

        for (var i = 0; i < bookings.length; i++) {
            var bDate = new Date(bookings[i].Booking_Date);
            var matchUser = userId ? bookings[i].User_ID === userId : true;
            if (matchUser && bDate >= start && bDate <= end) {
                filtered.push(bookings[i]);
            }
        }
        filtered.sort(function(a, b) {
            return new Date(b.Booking_Date) - new Date(a.Booking_Date);
        });
        return filtered;
    }

    function updateBooking(bookingId, updates) {
        var bookings = getBookings();
        for (var i = 0; i < bookings.length; i++) {
            if (bookings[i].Booking_ID === bookingId) {
                for (var key in updates) {
                    if (updates.hasOwnProperty(key)) {
                        bookings[i][key] = updates[key];
                    }
                }
                saveAll(KEYS.BOOKINGS, bookings);
                return bookings[i];
            }
        }
        return null;
    }

    function getAllBookingsSorted() {
        var bookings = getBookings();
        bookings.sort(function(a, b) {
            return new Date(b.Booking_Date) - new Date(a.Booking_Date);
        });
        return bookings;
    }

    function seedData() {
        if (localStorage.getItem(KEYS.USERS)) return;

        var users = [
            {
                User_ID: 'USR0001',
                FullName: 'Rahul Sharma',
                Rec_Address: '45 MG Road, Sector 12, Bangalore 560001',
                Email: 'rahul.sharma@email.com',
                MobileNumber: '9876543210',
                Password: 'Rahul@123',
                Role: 'Customer',
                Preferences: 'Email notifications'
            },
            {
                User_ID: 'USR0002',
                FullName: 'Priya Menon',
                Rec_Address: '12 Lake View, Anna Nagar, Chennai 600040',
                Email: 'priya.menon@email.com',
                MobileNumber: '9845612378',
                Password: 'Priya@456',
                Role: 'Customer',
                Preferences: 'SMS notifications'
            },
            {
                User_ID: 'USR0003',
                FullName: 'Amit Patel',
                Rec_Address: '78 Ring Road, Ahmedabad 380015',
                Email: 'amit.patel@email.com',
                MobileNumber: '9123456780',
                Password: 'Amit@789',
                Role: 'Customer',
                Preferences: 'Email and SMS'
            },
            {
                User_ID: 'USR0004',
                FullName: 'Deepak Verma',
                Rec_Address: '22 Civil Lines, Jaipur 302001',
                Email: 'deepak.verma@email.com',
                MobileNumber: '9988776655',
                Password: 'Deepak@321',
                Role: 'Officer',
                Preferences: ''
            },
            {
                User_ID: 'USR0005',
                FullName: 'Sneha Kulkarni',
                Rec_Address: '56 FC Road, Pune 411005',
                Email: 'sneha.kulkarni@email.com',
                MobileNumber: '9871234560',
                Password: 'Sneha@654',
                Role: 'Officer',
                Preferences: ''
            }
        ];

        var bookings = [
            {
                Booking_ID: '784512369874',
                User_ID: 'USR0001',
                Rec_Name: 'Vikram Singh',
                Rec_Address: '34 Nehru Place, New Delhi 110019',
                Rec_Pin: '110019',
                Rec_Mobile: '9654321870',
                Par_Weight_Gram: 750,
                Par_Contents_Description: 'Books and Documents',
                Par_Delivery_Type: 'Express',
                Par_Packing_Preference: 'Standard Packaging',
                Par_PickupTime: '2026-04-28T10:00',
                Par_DropoffTime: '2026-04-30T18:00',
                Par_ServiceCost: 150,
                Par_PaymentTime: '2026-04-28T09:30:00.000Z',
                Booking_Date: '2026-04-28T09:30:00.000Z',
                Par_Status: 'Delivered'
            },
            {
                Booking_ID: '654123987456',
                User_ID: 'USR0001',
                Rec_Name: 'Neha Gupta',
                Rec_Address: '89 Park Street, Kolkata 700016',
                Rec_Pin: '700016',
                Rec_Mobile: '9876501234',
                Par_Weight_Gram: 2000,
                Par_Contents_Description: 'Electronic Gadgets',
                Par_Delivery_Type: 'Standard',
                Par_Packing_Preference: 'Fragile Item Handling',
                Par_PickupTime: '2026-05-01T14:00',
                Par_DropoffTime: '2026-05-05T16:00',
                Par_ServiceCost: 250,
                Par_PaymentTime: '2026-05-01T13:45:00.000Z',
                Booking_Date: '2026-05-01T13:45:00.000Z',
                Par_Status: 'In Transit'
            },
            {
                Booking_ID: '321654987123',
                User_ID: 'USR0002',
                Rec_Name: 'Arjun Reddy',
                Rec_Address: '15 Jubilee Hills, Hyderabad 500033',
                Rec_Pin: '500033',
                Rec_Mobile: '9741258963',
                Par_Weight_Gram: 450,
                Par_Contents_Description: 'Clothing items',
                Par_Delivery_Type: 'Standard',
                Par_Packing_Preference: 'Eco-friendly Packaging',
                Par_PickupTime: '2026-05-02T09:00',
                Par_DropoffTime: '2026-05-06T12:00',
                Par_ServiceCost: 70,
                Par_PaymentTime: '2026-05-02T08:50:00.000Z',
                Booking_Date: '2026-05-02T08:50:00.000Z',
                Par_Status: 'Booked'
            },
            {
                Booking_ID: '159753486297',
                User_ID: 'USR0003',
                Rec_Name: 'Kiran Rao',
                Rec_Address: '67 Koramangala, Bangalore 560095',
                Rec_Pin: '560095',
                Rec_Mobile: '9632587410',
                Par_Weight_Gram: 6000,
                Par_Contents_Description: 'Machinery Parts',
                Par_Delivery_Type: 'Express',
                Par_Packing_Preference: 'Custom Packaging',
                Par_PickupTime: '2026-04-25T11:00',
                Par_DropoffTime: '2026-04-27T15:00',
                Par_ServiceCost: 555,
                Par_PaymentTime: '2026-04-25T10:30:00.000Z',
                Booking_Date: '2026-04-25T10:30:00.000Z',
                Par_Status: 'Returned'
            }
        ];

        saveAll(KEYS.USERS, users);
        saveAll(KEYS.BOOKINGS, bookings);
    }

    seedData();

    return {
        getUsers: getUsers,
        findUserById: findUserById,
        findUserByEmail: findUserByEmail,
        addUser: addUser,
        validateLogin: validateLogin,
        setSession: setSession,
        getSession: getSession,
        clearSession: clearSession,
        getBookings: getBookings,
        addBooking: addBooking,
        getBookingById: getBookingById,
        getBookingsByUser: getBookingsByUser,
        getLatestBookingsByUser: getLatestBookingsByUser,
        getBookingsByDateRange: getBookingsByDateRange,
        updateBooking: updateBooking,
        getAllBookingsSorted: getAllBookingsSorted,
        generateBookingId: generateBookingId
    };
})();
