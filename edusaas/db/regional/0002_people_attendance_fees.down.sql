DROP TABLE receipt_counter;
DROP TABLE fee_payment;
DROP TABLE student_fee;
DROP TABLE fee_item;
DROP TABLE attendance_record;
DROP INDEX student_admission_no;
ALTER TABLE student DROP COLUMN admission_no, DROP COLUMN guardian_name, DROP COLUMN guardian_phone, DROP COLUMN date_of_birth;
