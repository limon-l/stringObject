let capital = "Dhaka";
const capitalIncome = '20000';


// console.log(capital);
// console.log(capitalIncome);
// console.log(typeof capitalIncome);
// console.log(typeof capital);
// console.log(capital.length);
// capital[1] = 'M';
// console.log(capital);


// const School = "SGPHS";
// const College = "SGPHS";
// school = School.toUpperCase();
// college = College.toUpperCase();
// console.log(School.toUpperCase());
// console.log(College.toUpperCase());

// if (school === college) {
//     console.log("DEAL DONE");
    
// } else {
//     console.log("Fadai Felo");
    
// }
//     ;

// let name = 'Abdul lah Bin Qa der';
// let nickName = name.slice(0, 5);

// console.log(nickName);
// let splitName = name.split(' ');
// console.log(splitName);
// console.log(splitName.join(' &&'));


let first = 'Limon';
let middle = 'Roy';
let last = 'Apu';

let fullName = first +' '+ middle +' '+ last;

// console.log(fullName);

// let fullName2 = first.concat(' ', middle,' ', last);

// console.log(fullName2);

// console.log(last.includes('R'));

let reverse = '';

// for (const el of fullName) {
//     // console.log(el);
//     reverse = el + reverse; 
// }
// console.log(reverse);
let rev = '';

for (let i = 0; i < fullName.length; i++){
    rev = fullName[i] + rev;

}

// for (let i = 0; i < fullName.length; i++)
// console.log(rev);

let reversed = '';

reversed = fullName.split('').reverse().join('');

console.log(reversed);


