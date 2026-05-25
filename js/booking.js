var PMS = PMS || {};

PMS.Booking = (function() {

    function calculateCost(weightGram, deliveryType, packingPreference) {
        var baseCost = 0;
        var weight = parseInt(weightGram) || 0;

        if (weight <= 500) {
            baseCost = 50;
        } else if (weight <= 1000) {
            baseCost = 100;
        } else if (weight <= 5000) {
            baseCost = 200;
        } else {
            baseCost = 350;
        }

        var multiplier = 1;
        switch (deliveryType) {
            case 'Express':
                multiplier = 1.5;
                break;
            case 'Same Day':
                multiplier = 2.5;
                break;
            default:
                multiplier = 1;
        }

        var packingCost = 0;
        switch (packingPreference) {
            case 'Custom Packaging':
                packingCost = 30;
                break;
            case 'Eco-friendly Packaging':
                packingCost = 20;
                break;
            case 'Fragile Item Handling':
                packingCost = 50;
                break;
            default:
                packingCost = 0;
        }

        var totalCost = (baseCost * multiplier) + packingCost;
        return Math.round(totalCost);
    }

    function validateBookingData(data) {
        var errors = {};

        if (!data.Rec_Name || data.Rec_Name.trim().length === 0) {
            errors.Rec_Name = 'Receiver name is required.';
        } else if (data.Rec_Name.length < 2) {
            errors.Rec_Name = 'Receiver name must be at least 2 characters.';
        } else if (/\d/.test(data.Rec_Name)) {
            errors.Rec_Name = 'Receiver name must not contain numbers.';
        } else if (!/^[a-zA-Z\s.]+$/.test(data.Rec_Name)) {
            errors.Rec_Name = 'Receiver name can only contain letters, spaces and dots.';
        }
        if (!data.Rec_Address || data.Rec_Address.trim().length < 5) {
            errors.Rec_Address = 'Receiver address is required.';
        }
        if (!data.Rec_Pin || !/^\d{6}$/.test(data.Rec_Pin)) {
            errors.Rec_Pin = 'Enter a valid 6-digit pin code.';
        }
        if (!data.Rec_Mobile || !/^\d{10}$/.test(data.Rec_Mobile)) {
            errors.Rec_Mobile = 'Enter a valid 10-digit mobile number.';
        }
        if (!data.Par_Weight_Gram || parseInt(data.Par_Weight_Gram) <= 0) {
            errors.Par_Weight_Gram = 'Weight must be greater than 0.';
        }
        if (!data.Par_Contents_Description || data.Par_Contents_Description.trim().length === 0) {
            errors.Par_Contents_Description = 'Please describe the parcel contents.';
        }
        if (!data.Par_Delivery_Type) {
            errors.Par_Delivery_Type = 'Please select delivery type.';
        }
        if (!data.Par_Packing_Preference) {
            errors.Par_Packing_Preference = 'Please select packing preference.';
        }
        if (!data.Par_PickupTime) {
            errors.Par_PickupTime = 'Please select pickup time.';
        } else if (new Date(data.Par_PickupTime) < new Date()) {
            errors.Par_PickupTime = 'Pickup time cannot be in the past.';
        }
        if (!data.Par_DropoffTime) {
            errors.Par_DropoffTime = 'Please select drop-off time.';
        } else if (new Date(data.Par_DropoffTime) < new Date()) {
            errors.Par_DropoffTime = 'Drop-off time cannot be in the past.';
        } else if (data.Par_PickupTime && new Date(data.Par_DropoffTime) <= new Date(data.Par_PickupTime)) {
            errors.Par_DropoffTime = 'Drop-off time must be after pickup time.';
        }

        return errors;
    }

    function validateOfficerBookingData(data) {
        var errors = validateBookingData(data);

        if (!data.SenderName || data.SenderName.trim().length === 0) {
            errors.SenderName = 'Sender name is required.';
        } else if (/\d/.test(data.SenderName)) {
            errors.SenderName = 'Sender name must not contain numbers.';
        } else if (!/^[a-zA-Z\s.]+$/.test(data.SenderName)) {
            errors.SenderName = 'Sender name can only contain letters, spaces and dots.';
        }
        if (!data.SenderAddress || data.SenderAddress.trim().length < 5) {
            errors.SenderAddress = 'Sender address is required.';
        }
        if (!data.SenderContact || !/^\d{10}$/.test(data.SenderContact)) {
            errors.SenderContact = 'Enter valid 10-digit sender contact.';
        }

        return errors;
    }

    function createBooking(formData, userId) {
        var bookingData = {
            User_ID: userId,
            Rec_Name: formData.Rec_Name,
            Rec_Address: formData.Rec_Address,
            Rec_Pin: formData.Rec_Pin,
            Rec_Mobile: formData.Rec_Mobile,
            Par_Weight_Gram: parseInt(formData.Par_Weight_Gram),
            Par_Contents_Description: formData.Par_Contents_Description,
            Par_Delivery_Type: formData.Par_Delivery_Type,
            Par_Packing_Preference: formData.Par_Packing_Preference,
            Par_PickupTime: formData.Par_PickupTime,
            Par_DropoffTime: formData.Par_DropoffTime,
            Par_ServiceCost: calculateCost(formData.Par_Weight_Gram, formData.Par_Delivery_Type, formData.Par_Packing_Preference),
            Par_PaymentTime: '',
            Par_Status: 'Booked'
        };

        return bookingData;
    }

    return {
        calculateCost: calculateCost,
        validateBookingData: validateBookingData,
        validateOfficerBookingData: validateOfficerBookingData,
        createBooking: createBooking
    };
})();
