var PMS = PMS || {};

PMS.Auth = (function() {

    function validateUserId(userId) {
        if (!userId) return 'User ID is required.';
        if (userId.length < 5) return 'User ID must be at least 5 characters.';
        if (userId.length > 20) return 'User ID must not exceed 20 characters.';
        return '';
    }

    function validatePassword(password) {
        if (!password) return 'Password is required.';
        if (password.length > 30) return 'Not a valid password.';
        if (!/[A-Z]/.test(password)) return 'Not a valid password.';
        if (!/[a-z]/.test(password)) return 'Not a valid password.';
        if (!/[!@#$%^&*()_+\-=\[\]{};:'"\\|,.<>\/?]/.test(password)) return 'Not a valid password.';
        return '';
    }

    function validateEmail(email) {
        if (!email) return 'Email is required.';
        var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!pattern.test(email)) return 'Please enter a valid email address.';
        return '';
    }

    function validateMobile(mobile) {
        if (!mobile) return 'Mobile number is required.';
        if (!/^\d{10}$/.test(mobile)) return 'Mobile number must be exactly 10 digits.';
        return '';
    }

    function validateName(name) {
        if (!name) return 'Name is required.';
        if (name.length > 50) return 'Name must not exceed 50 characters.';
        if (name.length < 2) return 'Name must be at least 2 characters.';
        if (/\d/.test(name)) return 'Name must not contain numbers.';
        if (!/^[a-zA-Z\s.]+$/.test(name)) return 'Name can only contain letters, spaces and dots.';
        return '';
    }

    function handleLogin(userId, password) {
        var userIdErr = validateUserId(userId);
        if (userIdErr) return { success: false, field: 'userId', message: userIdErr };

        var passErr = validatePassword(password);
        if (passErr) return { success: false, field: 'password', message: passErr };

        var result = PMS.Storage.validateLogin(userId, password);
        if (!result.success) {
            return { success: false, field: 'global', message: result.message };
        }

        PMS.Storage.setSession(result.user);
        return { success: true, role: result.user.Role };
    }

    function handleRegistration(data) {
        var errors = {};

        var nameErr = validateName(data.FullName);
        if (nameErr) errors.FullName = nameErr;

        var emailErr = validateEmail(data.Email);
        if (emailErr) errors.Email = emailErr;

        var mobileErr = validateMobile(data.MobileNumber);
        if (mobileErr) errors.MobileNumber = mobileErr;

        if (!data.Rec_Address || data.Rec_Address.trim().length < 5) {
            errors.Rec_Address = 'Please enter a complete address with ZIP code.';
        }

        var passErr = validatePassword(data.Password);
        if (passErr) errors.Password = passErr;

        if (data.Password !== data.ConfirmPassword) {
            errors.ConfirmPassword = 'Passwords do not match.';
        }

        if (Object.keys(errors).length > 0) {
            return { success: false, errors: errors };
        }

        var existingEmail = PMS.Storage.findUserByEmail(data.Email);
        if (existingEmail) {
            return { success: false, errors: { Email: 'This email is already registered.' } };
        }

        var userData = {
            FullName: data.FullName,
            Rec_Address: data.Rec_Address,
            Email: data.Email,
            MobileNumber: data.MobileNumber,
            Password: data.Password,
            Role: 'Customer',
            Preferences: data.Preferences || ''
        };

        var savedUser = PMS.Storage.addUser(userData);
        return { success: true, userId: savedUser.User_ID };
    }

    function requireAuth(allowedRole) {
        var session = PMS.Storage.getSession();
        if (!session) {
            window.location.href = 'index.html';
            return null;
        }
        if (allowedRole && session.Role !== allowedRole) {
            window.location.href = 'index.html';
            return null;
        }
        return session;
    }

    function logout() {
        PMS.Storage.clearSession();
        window.location.href = 'index.html';
    }

    return {
        validateUserId: validateUserId,
        validatePassword: validatePassword,
        validateEmail: validateEmail,
        validateMobile: validateMobile,
        validateName: validateName,
        handleLogin: handleLogin,
        handleRegistration: handleRegistration,
        requireAuth: requireAuth,
        logout: logout
    };
})();
