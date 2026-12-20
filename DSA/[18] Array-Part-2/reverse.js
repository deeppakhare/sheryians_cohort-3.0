let arr = [1, 2, 3, 4, 5, 6];


// --------- Basic-------------

// let newArr = [];

// for(let i = arr.length -1; i >= 0; i--){
//     newArr.push(arr[i])
    
// }
// console.log(newArr);


// ----------- Mid ------------

// let i = 0;
// let j = arr.length - 1;
// while(j > i){
//     let temp = arr[i];
//     arr[i] = arr[j];
//     arr[j] = temp;
//     i++;
//     j--;
// }
// console.log(arr);



// ----------- Adv ------------


for(let i = 0; i < arr.length/2; i++){
    let temp = arr[i];
    arr[i] = arr[arr.length - i - 1];
    arr[arr.length - i - 1] = temp;
}
console.log(arr);
