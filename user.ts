export class User {
  public id: number;
  public name: string;
  public email: string;
  private password: string;
  protected phone: string;
  private _age: number;

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this._age = this.validateAge(age);
  }

  private validateAge(age: number): number {
    if (age < 18 || age > 60) {
      throw new Error("Age must be between 18 and 60.");
    }
    return age;
  }

  public get age(): number {
    return this._age;
  }

  public set age(value: number) {
    this._age = this.validateAge(value);
  }

  public displayInfo(): void {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
    console.log(`Age: ${this._age}`);
  }
}

export class Admin extends User {
  private role: string;

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
    role: string = "Admin"
  ) {
    super(id, name, email, password, phone, age);
    this.role = role;
  }

  public manageNotes(action: "approve" | "delete" | "pin", noteId: number): string {
    return `Admin ${this.name} (${this.role}) performed [${action}] on Note #${noteId}.`;
  }

  public override displayInfo(): void {
    super.displayInfo();
    console.log(`Role: ${this.role}`);
  }
}