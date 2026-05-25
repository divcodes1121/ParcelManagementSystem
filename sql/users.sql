-- US002: Insert 5 users into tbl_UserProfile
INSERT INTO tbl_UserProfile (User_ID, FullName, Rec_Address, Email, MobileNumber, Password, Role)
VALUES ('USR0001', 'Rahul Sharma', '45 MG Road, Sector 12, Bangalore 560001', 'rahul.sharma@email.com', '9876543210', 'Rahul@123', 'Customer');

INSERT INTO tbl_UserProfile (User_ID, FullName, Rec_Address, Email, MobileNumber, Password, Role)
VALUES ('USR0002', 'Priya Menon', '12 Lake View, Anna Nagar, Chennai 600040', 'priya.menon@email.com', '9845612378', 'Priya@456', 'Customer');

INSERT INTO tbl_UserProfile (User_ID, FullName, Rec_Address, Email, MobileNumber, Password, Role)
VALUES ('USR0003', 'Amit Patel', '78 Ring Road, Ahmedabad 380015', 'amit.patel@email.com', '9123456780', 'Amit@789', 'Customer');

INSERT INTO tbl_UserProfile (User_ID, FullName, Rec_Address, Email, MobileNumber, Password, Role)
VALUES ('USR0004', 'Deepak Verma', '22 Civil Lines, Jaipur 302001', 'deepak.verma@email.com', '9988776655', 'Deepak@321', 'Officer');

INSERT INTO tbl_UserProfile (User_ID, FullName, Rec_Address, Email, MobileNumber, Password, Role)
VALUES ('USR0005', 'Sneha Kulkarni', '56 FC Road, Pune 411005', 'sneha.kulkarni@email.com', '9871234560', 'Sneha@654', 'Officer');

SELECT * FROM tbl_UserProfile;
