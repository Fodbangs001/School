"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = __importDefault(require("../config/database"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const seedData = () => __awaiter(void 0, void 0, void 0, function* () {
    console.log('Starting MySQL database seed...');
    try {
        // Seed Sample Students
        const students = [
            ['STU20260001', 'John', 'Doe', 'john.doe@student.kissymunicipal.edu.sl', '+232761234567', '2008-05-15', 'male', '123 Kissy Road, Freetown', 'SSS1', 'science', 'James Doe', '+232761234568', 'james.doe@email.com', '2024-09-01', 'active'],
            ['STU20260002', 'Mary', 'Johnson', 'mary.johnson@student.kissymunicipal.edu.sl', '+232762234567', '2007-08-22', 'female', '456 Wellington Street, Freetown', 'SSS2', 'arts', 'Sarah Johnson', '+232762234568', null, '2023-09-01', 'active'],
            ['STU20260003', 'Ibrahim', 'Kamara', 'ibrahim.kamara@student.kissymunicipal.edu.sl', '+232763234567', '2006-12-10', 'male', '789 Lumley Beach Road, Freetown', 'SSS3', 'commercial', 'Alhaji Kamara', '+232763234568', null, '2022-09-01', 'active']
        ];
        console.log('Seeding students...');
        for (const student of students) {
            yield database_1.default.execute(`INSERT INTO students (
                    student_id, first_name, last_name, email, phone, date_of_birth,
                    gender, address, class, stream, guardian_name, guardian_phone,
                    guardian_email, enrollment_date, status
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, student);
        }
        console.log(`✓ ${students.length} students added`);
        // Seed Sample Teachers
        const teachers = [
            ['TCH20260001', 'Alpha Beddor', 'Kanu', 'principal@kissymunicipal.edu.sl', '+232761000001', '1970-03-15', 'male', 'Principal Quarters, Kissy', 'Administration', 'Education Management', 'PhD in Education', 25, '1999-01-01', 'active'],
            ['TCH20260002', 'Fatmata', 'Sesay', 'f.sesay@kissymunicipal.edu.sl', '+232761000002', '1985-07-20', 'female', '45 Sanders Street, Freetown', 'Science', 'Physics, Mathematics', 'MSc Physics', 12, '2012-09-01', 'active']
        ];
        console.log('Seeding teachers...');
        for (const teacher of teachers) {
            yield database_1.default.execute(`INSERT INTO teachers (
                    employee_id, first_name, last_name, email, phone, date_of_birth,
                    gender, address, department, subjects, qualification, experience,
                    join_date, status
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, teacher);
        }
        console.log(`✓ ${teachers.length} teachers added`);
        // Seed Default Admin User
        const adminPassword = yield bcryptjs_1.default.hash('Admin@123', 10);
        yield database_1.default.execute('INSERT INTO users (email, password, role, reference_id) VALUES (?, ?, ?, ?)', ['admin@kissymunicipal.edu.sl', adminPassword, 'admin', 'ADMIN001']);
        console.log('✓ Admin user added');
        // Seed Sample Announcements
        const announcements = [
            ['Welcome to the New Academic Year 2025/2026', 'We are excited to welcome all students back to Kissy Municipal Senior Secondary School for the new academic year.', 'high', 'all'],
            ['Student Portal Now Available', 'Access your grades, assignments, and class schedules through our new online portal.', 'medium', 'students'],
            ['Library Hours Extended', 'The school library will now be open from 7:00 AM to 6:00 PM on weekdays.', 'low', 'all']
        ];
        console.log('Seeding announcements...');
        for (const announcement of announcements) {
            yield database_1.default.execute('INSERT INTO announcements (title, message, priority, target_audience) VALUES (?, ?, ?, ?)', announcement);
        }
        console.log(`✓ ${announcements.length} announcements added`);
        console.log('Database seeding completed successfully!');
        process.exit(0);
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
});
seedData();
