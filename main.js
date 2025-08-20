// 1-masala
// interface UserType {
//     id: number,
//     name: string,
//     age: number
// }
// let users: UserType[] = [
//     {
//         id: 1,
//         name: "Hamroz",
//         age: 35
//     },
//     {
//         id: 2,
//         name: "Sarvar",
//         age: 41
//     },
//     {
//         id: 3,
//         name: "Shuhrat",
//         age: 25
//     },
//     {
//         id: 4,
//         name: "Ali",
//         age: 21
//     }
// ]
// function sortUser(value: "name" | "age"): UserType[] {
//     if (value == "name") {
//         return users.sort((a: UserType, b: UserType) => a.name.localeCompare(b.name))
//     }
//     else {
//         return users.sort((a: UserType, b: UserType) => a.age - b.age)
//     }
// }
// let res = sortUser("age")
// console.log(res);
// 2-masala
// interface UserType {
//     id:number,
//     name:string | null 
// }
// let size:number = Number(prompt("Size kiriting"))
// let users:Array<UserType> = []
// function fn():UserType[]{
//     for(let i = 0; i < size; i++){
//         let username:string | null = prompt(`${i+1} Ism kiriting`)
//         const data:UserType = {id:users.length, name:username}
//         users.push(data)
//     }
//     return users
// }
// let res = fn()
// console.log(res);
// 3-masala
const users = [
    { name: "Ali", purchases: [12000, 35000, 27000] },
    { name: "Vali", purchases: [15000, 30000, 22000] },
    { name: "Sami", purchases: [10000, 18000, 37000] },
];
export {};
//# sourceMappingURL=main.js.map