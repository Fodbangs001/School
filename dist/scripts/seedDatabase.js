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
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedData = void 0;
const firebase_1 = require("../config/firebase");
// Seed script to populate initial data in Firestore
const seedData = () => __awaiter(void 0, void 0, void 0, function* () {
    console.log('Starting database seed...');
    try {
        // Seed Sample Students
        const students = [
            {
                studentId: 'STU20260001',
                firstName: 'John',
                lastName: 'Doe',
                email: 'john.doe@student.kissymunicipal.edu.sl',
                phone: '+232761234567',
                dateOfBirth: firebase_1.Timestamp.fromDate(new Date('2008-05-15')),
                gender: 'male',
                address: '123 Kissy Road, Freetown',
                class: 'SSS1',
                stream: 'science',
                guardianName: 'James Doe',
                guardianPhone: '+232761234568',
                guardianEmail: 'james.doe@email.com',
                enrollmentDate: firebase_1.Timestamp.fromDate(new Date('2024-09-01')),
                status: 'active',
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            },
            {
                studentId: 'STU20260002',
                firstName: 'Mary',
                lastName: 'Johnson',
                email: 'mary.johnson@student.kissymunicipal.edu.sl',
                phone: '+232762234567',
                dateOfBirth: firebase_1.Timestamp.fromDate(new Date('2007-08-22')),
                gender: 'female',
                address: '456 Wellington Street, Freetown',
                class: 'SSS2',
                stream: 'arts',
                guardianName: 'Sarah Johnson',
                guardianPhone: '+232762234568',
                enrollmentDate: firebase_1.Timestamp.fromDate(new Date('2023-09-01')),
                status: 'active',
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            },
            {
                studentId: 'STU20260003',
                firstName: 'Ibrahim',
                lastName: 'Kamara',
                email: 'ibrahim.kamara@student.kissymunicipal.edu.sl',
                phone: '+232763234567',
                dateOfBirth: firebase_1.Timestamp.fromDate(new Date('2006-12-10')),
                gender: 'male',
                address: '789 Lumley Beach Road, Freetown',
                class: 'SSS3',
                stream: 'commercial',
                guardianName: 'Alhaji Kamara',
                guardianPhone: '+232763234568',
                enrollmentDate: firebase_1.Timestamp.fromDate(new Date('2022-09-01')),
                status: 'active',
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            }
        ];
        console.log('Seeding students...');
        for (const student of students) {
            yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.students, student);
        }
        console.log(`✓ ${students.length} students added`);
        // Seed Sample Teachers
        const teachers = [
            {
                employeeId: 'TCH20260001',
                firstName: 'Alpha Beddor',
                lastName: 'Kanu',
                email: 'principal@kissymunicipal.edu.sl',
                phone: '+232761000001',
                dateOfBirth: firebase_1.Timestamp.fromDate(new Date('1970-03-15')),
                gender: 'male',
                address: 'Principal Quarters, Kissy',
                department: 'Administration',
                subjects: ['Education Management'],
                qualification: 'PhD in Education',
                experience: 25,
                joinDate: firebase_1.Timestamp.fromDate(new Date('1999-01-01')),
                status: 'active',
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            },
            {
                employeeId: 'TCH20260002',
                firstName: 'Fatmata',
                lastName: 'Sesay',
                email: 'f.sesay@kissymunicipal.edu.sl',
                phone: '+232761000002',
                dateOfBirth: firebase_1.Timestamp.fromDate(new Date('1985-07-20')),
                gender: 'female',
                address: '45 Sanders Street, Freetown',
                department: 'Science',
                subjects: ['Physics', 'Mathematics'],
                qualification: 'MSc Physics',
                experience: 12,
                joinDate: firebase_1.Timestamp.fromDate(new Date('2012-09-01')),
                status: 'active',
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            },
            {
                employeeId: 'TCH20260003',
                firstName: 'Mohamed',
                lastName: 'Conteh',
                email: 'm.conteh@kissymunicipal.edu.sl',
                phone: '+232761000003',
                dateOfBirth: firebase_1.Timestamp.fromDate(new Date('1980-11-05')),
                gender: 'male',
                address: '78 Circular Road, Freetown',
                department: 'Arts',
                subjects: ['English Language', 'Literature'],
                qualification: 'MA English',
                experience: 15,
                joinDate: firebase_1.Timestamp.fromDate(new Date('2009-09-01')),
                status: 'active',
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            }
        ];
        console.log('Seeding teachers...');
        for (const teacher of teachers) {
            yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.teachers, teacher);
        }
        console.log(`✓ ${teachers.length} teachers added`);
        // Seed Sample News
        const news = [
            {
                title: 'Welcome to the New Academic Year 2025/2026',
                content: 'We are excited to welcome all students back to Kissy Municipal Senior Secondary School for the 2025/2026 academic year. This year promises to be filled with new opportunities, enhanced learning experiences, and continued growth for all our students.',
                excerpt: 'We are excited to welcome all students back for the new academic year.',
                author: 'Mr. Alpha Beddor Kanu',
                category: 'academic',
                isPublished: true,
                publishedAt: firebase_1.Timestamp.fromDate(new Date()),
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            },
            {
                title: 'Inter-House Sports Competition 2026',
                content: 'The annual Inter-House Sports Competition will be held from January 15-17, 2026. All students are encouraged to participate and represent their houses. Events include athletics, football, volleyball, and table tennis.',
                excerpt: 'Annual sports competition scheduled for January 15-17, 2026.',
                author: 'Sports Department',
                category: 'sports',
                isPublished: true,
                publishedAt: firebase_1.Timestamp.fromDate(new Date()),
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            },
            {
                title: 'Student Portal Now Available',
                content: 'We are pleased to announce that our new Student Portal is now live! Students can access their grades, assignments, class schedules, and important announcements. Login credentials have been sent to all registered students.',
                excerpt: 'Access your academic information through our new online portal.',
                author: 'IT Department',
                category: 'announcements',
                isPublished: true,
                publishedAt: firebase_1.Timestamp.fromDate(new Date()),
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            }
        ];
        console.log('Seeding news...');
        for (const article of news) {
            yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.news, article);
        }
        console.log(`✓ ${news.length} news articles added`);
        // Seed Sample Events
        const events = [
            {
                title: 'First Term Examinations',
                description: 'First term examinations for all classes. Students should prepare adequately.',
                startDate: firebase_1.Timestamp.fromDate(new Date('2026-03-15')),
                endDate: firebase_1.Timestamp.fromDate(new Date('2026-03-25')),
                location: 'All Classrooms',
                type: 'academic',
                isAllDay: true,
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            },
            {
                title: 'Parent-Teacher Meeting',
                description: 'Quarterly meeting to discuss student progress and school activities.',
                startDate: firebase_1.Timestamp.fromDate(new Date('2026-02-10T09:00:00')),
                endDate: firebase_1.Timestamp.fromDate(new Date('2026-02-10T14:00:00')),
                location: 'School Assembly Hall',
                type: 'meeting',
                isAllDay: false,
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            },
            {
                title: 'Independence Day Celebration',
                description: 'Celebrating Sierra Leone Independence Day with cultural performances and activities.',
                startDate: firebase_1.Timestamp.fromDate(new Date('2026-04-27')),
                endDate: firebase_1.Timestamp.fromDate(new Date('2026-04-27')),
                location: 'School Grounds',
                type: 'cultural',
                isAllDay: true,
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            }
        ];
        console.log('Seeding events...');
        for (const event of events) {
            yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.events, event);
        }
        console.log(`✓ ${events.length} events added`);
        // Seed Sample Announcements
        const announcements = [
            {
                title: 'Uniform Policy Reminder',
                message: 'All students are reminded to wear the complete school uniform at all times. This includes the school blazer, tie, and proper footwear.',
                priority: 'medium',
                targetAudience: 'students',
                isActive: true,
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            },
            {
                title: 'Library Opening Hours Extended',
                message: 'The school library will now be open from 7:00 AM to 6:00 PM on weekdays to accommodate student study needs.',
                priority: 'low',
                targetAudience: 'all',
                isActive: true,
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            },
            {
                title: 'COVID-19 Safety Protocols',
                message: 'Please continue to observe all health and safety protocols including hand washing and maintaining social distance where necessary.',
                priority: 'high',
                targetAudience: 'all',
                isActive: true,
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            }
        ];
        console.log('Seeding announcements...');
        for (const announcement of announcements) {
            yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.announcements, announcement);
        }
        console.log(`✓ ${announcements.length} announcements added`);
        // Seed Sample Courses
        const courses = [
            {
                code: 'PHY101',
                name: 'Physics',
                description: 'Introduction to Physics covering mechanics, waves, and thermodynamics.',
                department: 'Science',
                teacherId: 'TCH20260002',
                class: 'SSS1',
                stream: 'science',
                credits: 4,
                schedule: [
                    { day: 'Monday', startTime: '08:00', endTime: '09:30' },
                    { day: 'Wednesday', startTime: '10:00', endTime: '11:30' },
                    { day: 'Friday', startTime: '08:00', endTime: '09:30' }
                ],
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            },
            {
                code: 'ENG101',
                name: 'English Language',
                description: 'Comprehensive English language course covering grammar, writing, and comprehension.',
                department: 'Arts',
                teacherId: 'TCH20260003',
                class: 'SSS1',
                credits: 4,
                schedule: [
                    { day: 'Tuesday', startTime: '08:00', endTime: '09:30' },
                    { day: 'Thursday', startTime: '08:00', endTime: '09:30' }
                ],
                createdAt: firebase_1.Timestamp.fromDate(new Date()),
                updatedAt: firebase_1.Timestamp.fromDate(new Date())
            }
        ];
        console.log('Seeding courses...');
        for (const course of courses) {
            yield (0, firebase_1.addDoc)(firebase_1.collectionsRef.courses, course);
        }
        console.log(`✓ ${courses.length} courses added`);
        console.log('\n✅ Database seeding completed successfully!');
    }
    catch (error) {
        console.error('Error seeding database:', error);
        throw error;
    }
});
exports.seedData = seedData;
// Run seed
seedData();
