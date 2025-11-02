const greet = (name , message = "Welcome!") => {
    this.name = name;
    this.message = message;
    return `${this.message}, ${this.name}`;
}

console.log(greet("Alice"));