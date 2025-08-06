let username: string = "AAAa";
let age: number = 20;
let job: string = "develop";

const displayUser = (name: string, age: number, job: string) => {
  console.log(`
        Name: ${name}
        Age: ${age}
        Job: ${job}
        `);
};

displayUser(username, age, job);
