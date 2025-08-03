const mobile = {
    brand: 'samsu',
    model: 'M23',
    processor: 2584,
    ram: 6,
    rom: 128,
    variants: {
        year: 2021,
        unique: {
            processor: 3365,
            ram: 8,
            camera: '118mp'
        }
    }
}

// const keys = Object.keys(mobile);
// const values = Object.values(mobile);
// console.log(keys);
// console.log(values);

// mobile.variants.unique.camera = '148mp';

// console.log(mobile);
// console.log(mobile.variants);
// console.log(mobile.variants.unique);
// console.log(mobile.variants.unique.camera);


// for (const el in mobile) {
//     console.log(el);
//     console.log(mobile[el]);
// }

const Keys = Object.keys(mobile);
console.log(Keys);


for (const key of Keys) {
    console.log(key);
    console.log(mobile[key]);
    
}