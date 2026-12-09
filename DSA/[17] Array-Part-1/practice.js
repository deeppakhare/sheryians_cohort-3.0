function findGreatestElementAndIndex(arr) {
    // Write your logic here
    let maxElement = arr[0];
    for(let i = 1; i < arr.length; i++){
        if(maxElement < arr[i]){
            maxElement = arr[i];
        }
        
    }
    let maxElementindex = arr.indexOf(maxElement);
    let arr1 = [];
    arr1.push(maxElement,maxElementindex);
    return arr1 
}

module.exports = { findGreatestElementAndIndex };