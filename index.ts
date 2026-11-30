import { Admin, User } from "./user";
import { NoteBook } from "./notebook";
import { UserNotebooks } from "./user-notebooks";
import { Storage } from "./storage";
import { Note } from "./note";

// 1. Base Class - User
const ali = new User(1, "Ali", "ali@example.com", "secret123", "01000000000", 22);
ali.displayInfo();

// 2. Inheritance - Admin
const admin = new Admin(2, "Omar", "omar@example.com", "admin123", "01111111111", 30, "SuperAdmin");
admin.displayInfo();

// 3 & 4. NoteBook (Composition) & Note (Association + preview)
const workBook = new NoteBook(101, "Work Notes");
const note1 = workBook.addNote(
  1,
  "TypeScript OOP",
  "Composition means child lifecycle is managed by the parent class.",
  ali
);
console.log("Preview:", note1.preview(25));
console.log(admin.manageNotes("approve", note1.id));

// 5. Aggregation - User and NoteBook
const studyBook = new NoteBook(102, "Database Revision");
const aliLibrary = new UserNotebooks(ali, [workBook]);
aliLibrary.assignNoteBook(studyBook);
console.log("Ali Notebooks Count:", aliLibrary.getNoteBooks().length);

// 7. Generics - Storage<T>
const usersStorage = new Storage<User>();
usersStorage.addItem(ali);
usersStorage.addItem(admin);

const notesStorage = new Storage<Note>();
notesStorage.addItem(note1);

console.log("Stored Users:", usersStorage.getAllItems().length);
console.log("Stored Notes:", notesStorage.getAllItems().length);