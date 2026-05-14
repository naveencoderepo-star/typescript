type User = {
    name: string;
    age: number;
    email?: string; // The '?' makes email optional
}

let user: User = { name: "Naveen", age: 10 };
let email = user.email; // Now this is perfectly valid! (email will be string | undefined)
let user2: User = { name: "Naveen", age: 10, email: "[EMAIL_ADDRESS]" };