import { User } from "./user";

export class Note {
  public id: number;
  public title: string;
  public content: string;
  public author: User;
  public userId: number;

  constructor(id: number, title: string, content: string, author: User) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.author = author;
    this.userId = author.id;
  }

  public preview(maxLength: number = 30): string {
    if (this.content.length <= maxLength) {
      return this.content;
    }
    return `${this.content.slice(0, maxLength)}...`;
  }
}