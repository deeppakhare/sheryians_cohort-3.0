let arr = [23, 14, 56, 87, 44, 90, 27];

let first = Math.max(arr[0], arr[1])
let second = Math.min(arr[0], arr[1])

for(let i = 2; i < arr.length; i++){
    if(arr[i] > first) {
        let temp = first;
        first = arr[i];
        second = temp
    }else if((arr[i] > second && arr[i] < first && arr[i] != first)){
        second = arr[i]
    }
}

console.log(second);
