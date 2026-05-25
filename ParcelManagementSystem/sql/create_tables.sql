-- US001: Create User Profile Table
CREATE TABLE tbl_UserProfile (
    User_ID         VARCHAR(20)     PRIMARY KEY,
    FullName        VARCHAR(50)     NOT NULL,
    Rec_Address     VARCHAR(200)    NOT NULL,
    Email           VARCHAR(100)    UNIQUE NOT NULL,
    MobileNumber    VARCHAR(15)     NOT NULL,
    Password        VARCHAR(30)     NOT NULL,
    Role            VARCHAR(20)     NOT NULL CHECK (Role IN ('Customer', 'Officer'))
);

-- US004: Create Booking Table
CREATE TABLE tbl_Booking (
    Booking_ID                  VARCHAR(12)     PRIMARY KEY,
    User_ID                     VARCHAR(20)     NOT NULL,
    Rec_Name                    VARCHAR(50)     NOT NULL,
    Rec_Address                 VARCHAR(200)    NOT NULL,
    Rec_Pin                     VARCHAR(6)      NOT NULL,
    Rec_Mobile                  VARCHAR(15)     NOT NULL,
    Par_Weight_Gram             INT             NOT NULL,
    Par_Contents_Description    VARCHAR(200)    NOT NULL,
    Par_Delivery_Type           VARCHAR(20)     NOT NULL,
    Par_Packing_Preference      VARCHAR(50)     NOT NULL,
    Par_PickupTime              DATETIME,
    Par_DropoffTime             DATETIME,
    Par_ServiceCost             DECIMAL(10,2)   NOT NULL,
    Par_PaymentTime             DATETIME,
    Booking_Date                DATETIME        DEFAULT CURRENT_TIMESTAMP,
    Par_Status                  VARCHAR(20)     DEFAULT 'Booked' CHECK (Par_Status IN ('Booked', 'Picked Up', 'In Transit', 'Delivered', 'Returned')),
    FOREIGN KEY (User_ID) REFERENCES tbl_UserProfile(User_ID)
);
