export class Client {
	id: number;
	firstName: string;
	lastName: string;
	surname: string;
	phone: string;
  email: string;

	constructor(
		id: number,
		firstName: string,
		lastName: string,
		surname: string,
		phone: string,
    email: string
	) {
		this.id = id;
		this.firstName = firstName;
		this.lastName = lastName;
		this.surname = surname;
		this.phone = phone;
    this.email = email;
	}
}
