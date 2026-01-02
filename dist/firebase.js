"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
// Export all Firebase services
__exportStar(require("./config/firebase"), exports);
__exportStar(require("./models/types"), exports);
__exportStar(require("./services/studentService"), exports);
__exportStar(require("./services/teacherService"), exports);
__exportStar(require("./services/newsService"), exports);
__exportStar(require("./services/gradeService"), exports);
__exportStar(require("./services/authService"), exports);
__exportStar(require("./services/contactService"), exports);
__exportStar(require("./services/otherServices"), exports);
