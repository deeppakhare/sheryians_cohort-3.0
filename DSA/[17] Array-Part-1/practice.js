function findSecondGreatestElement(arr) {
    // Write your logic here
    let first = Math.max(arr[0],arr[1]);
    let second = Math.min(arr[0],arr[1]);
    for(let i = 2; i < arr.length; i++){
        if(arr[i] > first ){
            let temp = first;
            first = arr[i];
            second = temp;
        } else if((arr[i] > second && arr[i] < first) && arr[i] != first){
            second = arr[i];
        }
    }
    return second;
}

module.exports = { findSecondGreatestElement };