import { Note } from "./note";
import { User } from "./user";

export class NoteBook {
  public id: number;
  public name: string;
  private notes: Note[] = [];

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }

  public addNote(id: number, title: string, content: string, author: User): Note {
    const newNote = new Note(id, title, content, author);
    this.notes.push(newNote);
    return newNote;
  }

  public removeNote(noteId: number): boolean {
    const index = this.notes.findIndex((note) => note.id === noteId);
    if (index === -1) {
      return false;
    }
    this.notes.splice(index, 1);
    return true;
  }

  public getNotes(): Note[] {
    return [...this.notes];
  }
}