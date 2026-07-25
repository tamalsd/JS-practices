let str = "meow is mow";
console.log(str);

let str2 = 'my car name is "lamborgini"';
console.log(str2);

let str3 = `my car name is "lamborgini"`;
console.log(str3);

let carName = "Toyota";
console.log("My car name is " + carName)

let carName2 = "BmWm";
console.log(`My car name is ${carName2}`);


console.log(carName2.length);
console.log(carName2.toUpperCase());
console.log(carName2.toLowerCase());
console.log(carName2.charAt(1));
console.log(carName2.indexOf("m"));
console.log(carName2.concat(" ", "meow"));

let str4 = "My country is Bangladesh";
console.log(str4.slice(3, 10));
console.log(str4.slice(-9, -3));
console.log(str4.slice(3));
console.log("I,am,not,a,football,fan".split(","))

let person = {
    id: "123",
    name: "mr. meow",
    age: 20
}

console.log(typeof person);
console.log(person.id);
console.log(person.name);
console.log(person.age);


console.log(person["id"]);

let booklist = [
    {
        bookId: "b1",
        title: "abc Book"

    },
    {
        bookId: "b2",
        title: "abc Book2"

    }
];

console.log(booklist);