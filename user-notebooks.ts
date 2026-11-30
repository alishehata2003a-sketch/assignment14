import { NoteBook } from "./notebook";
import { User } from "./user";

export class UserNotebooks {
  public readonly user: User;
  private notebooks: NoteBook[] = [];

  constructor(user: User, initialNotebooks: NoteBook[] = []) {
    this.user = user;
    this.notebooks = [...initialNotebooks];
  }

  public assignNoteBook(notebook: NoteBook): void {
    const exists = this.notebooks.some((nb) => nb.id === notebook.id);
    if (!exists) {
      this.notebooks.push(notebook);
    }
  }

  public unassignNoteBook(notebookId: number): boolean {
    const index = this.notebooks.findIndex((nb) => nb.id === notebookId);
    if (index === -1) {
      return false;
    }
    this.notebooks.splice(index, 1);
    return true;
  }

  public getNoteBooks(): NoteBook[] {
    return [...this.notebooks];
  }
}