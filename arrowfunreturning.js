const createStudent = (name, mark) => ({
    name: name,
    mark: mark,
    result: mark >= 40 ? "Pass" : "Fail"
});

console.log(createStudent("Ameeen", 90));
console.log(createStudent("sahal",85));