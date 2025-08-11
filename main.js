let arr = [2, 4, 9, 10, 45, 67, 8, 90]
console.log(arr , `boshlanishidagi array`)

let arrNew = []

for(let i = 0 ; i < arr.length ; i++){
    if(arr[i] % 2 === 0){
        arrNew.push(arr[i])
    }
}
console.log(arrNew , `juft sonlarga ajratilgan array`)

