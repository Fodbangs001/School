// Student Interface
export interface Student {
    id?: string;
    studentId: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    dateOfBirth: Date;
    gender: 'male' | 'female' | 'other';
    address: string;
    class: string; // SSS1, SSS2, SSS3
    stream: 'science' | 'arts' | 'commercial';
    guardianName: string;
    guardianPhone: string;
    guardianEmail?: string;
    enrollmentDate: Date;
    status: 'active' | 'inactive' | 'graduated' | 'suspended';
    profileImage?: string;
    createdAt: Date;
    updatedAt: Date;
}

// Teacher Interface
export interface Teacher {
    id?: string;
    employeeId: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dateOfBirth: Date;
    gender: 'male' | 'female' | 'other';
    address: string;
    department: string;
    subjects: string[];
    qualification: string;
    experience: number; // years
    joinDate: Date;
    status: 'active' | 'inactive' | 'on_leave';
    profileImage?: string;
    createdAt: Date;
    updatedAt: Date;
}

// User Interface (for authentication)
export interface User {
    id?: string;
    email: string;
    role: 'admin' | 'teacher' | 'student' | 'parent';
    referenceId: string; // studentId or employeeId
    isActive: boolean;
    lastLogin?: Date;
    createdAt: Date;
    updatedAt: Date;
}

// News Interface
export interface News {
    id?: string;
    title: string;
    content: string;
    excerpt: string;
    author: string;
    category: 'academic' | 'sports' | 'events' | 'announcements' | 'general';
    image?: string;
    isPublished: boolean;
    publishedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
}

// Event Interface
export interface Event {
    id?: string;
    title: string;
    description: string;
    startDate: Date;
    endDate: Date;
    location: string;
    type: 'academic' | 'sports' | 'cultural' | 'meeting' | 'holiday';
    isAllDay: boolean;
    createdAt: Date;
    updatedAt: Date;
}

// Announcement Interface
export interface Announcement {
    id?: string;
    title: string;
    message: string;
    priority: 'low' | 'medium' | 'high' | 'urgent';
    targetAudience: 'all' | 'students' | 'teachers' | 'parents';
    expiresAt?: Date;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

// Course Interface
export interface Course {
    id?: string;
    code: string;
    name: string;
    description: string;
    department: string;
    teacherId: string;
    class: string;
    stream?: string;
    credits: number;
    schedule: {
        day: string;
        startTime: string;
        endTime: string;
    }[];
    createdAt: Date;
    updatedAt: Date;
}

// Grade Interface
export interface Grade {
    id?: string;
    studentId: string;
    courseId: string;
    term: 'first' | 'second' | 'third';
    academicYear: string;
    continuousAssessment: number;
    examScore: number;
    totalScore: number;
    grade: string;
    remarks?: string;
    createdAt: Date;
    updatedAt: Date;
}

// Assignment Interface
export interface Assignment {
    id?: string;
    courseId: string;
    title: string;
    description: string;
    dueDate: Date;
    totalMarks: number;
    attachments?: string[];
    submissions?: {
        studentId: string;
        submittedAt: Date;
        attachments: string[];
        marks?: number;
        feedback?: string;
    }[];
    createdAt: Date;
    updatedAt: Date;
}

// Attendance Interface
export interface Attendance {
    id?: string;
    studentId: string;
    courseId: string;
    date: Date;
    status: 'present' | 'absent' | 'late' | 'excused';
    remarks?: string;
    createdAt: Date;
}

// Contact Message Interface
export interface ContactMessage {
    id?: string;
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
    status: 'new' | 'read' | 'replied';
    repliedAt?: Date;
    createdAt: Date;
}

// Admission Application Interface
export interface AdmissionApplication {
    id?: string;
    applicationNumber: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    dateOfBirth: Date;
    gender: 'male' | 'female' | 'other';
    address: string;
    previousSchool: string;
    previousClass: string;
    applyingForClass: string;
    preferredStream: 'science' | 'arts' | 'commercial';
    guardianName: string;
    guardianPhone: string;
    guardianEmail?: string;
    guardianRelation: string;
    documents?: {
        type: string;
        url: string;
    }[];
    status: 'pending' | 'under_review' | 'accepted' | 'rejected';
    reviewNotes?: string;
    createdAt: Date;
    updatedAt: Date;
}

// Gallery Item Interface
export interface GalleryItem {
    id?: string;
    title: string;
    description?: string;
    imageUrl: string;
    category: 'campus' | 'events' | 'sports' | 'academics' | 'cultural';
    isFeatured: boolean;
    uploadedBy: string;
    createdAt: Date;
}

