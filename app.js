// 1-masala
// let obj = new Map([
//     ['a', 1],
//     ['b', 2],
//     ['c', 3],
//     ['d', 4]
// ])

// function deleteMany(obj, ...keys) {
//     keys.forEach((val) => {
//         obj.delete(val)
//     })

// }
// deleteMany(obj, "a", "c")
// console.log(obj);

// 2-masala
// const mapObj = obj = new Map([['a', 2], ['b', 5], ['c', 3]])
// let mapVal = mapObj.values()
// let sum = 0
// for (let i of mapVal) {
//     sum += i
// }
// console.log(sum);

// 3-masala
// let map1 = new Map([['apple', 1], ['banana', 2], ['orange', 3]])
// let map2 = new Map([['apple', 4], ['orange', 5], ['grape', 6]])

// let getMapIntersection = function (map1, map2) {
//     let newMap = new Map()
//     map1.forEach((value, key) => {
//         if (!map2.has(key)) {
//             newMap.set(key, value)
//         }
//     })

//     map2.forEach((value, key) => {
//         if (!map1.has(key)) {
//             newMap.set(key, value)
//         }
//     })
//     return newMap
// }

// const result = getMapIntersection(map1, map2)
// console.log(result);

// 4-masala  //chala
// let obj = new WeakMap([[{id: 1}, 'John'], [{id: 2}, 'Jane'], [{id: 3}, 'Alice']])
// function getter(obj) {

// }
// const result = getter(obj)
// console.log(result);

// 5-masala
// let set1 = new Set([1, 2, 3])
// let set2 = new Set([2, 3, 4])
// function setUnion(set1, set2) {
//     let newSet = new Set([...set1, ...set2])
//     console.log(newSet);
// }
// setUnion(set1, set2)


// 6-masala
// let set1 = new Set([1, 2, 3])
// let set2 = new Set([2, 3, 4])

// function setIntersection(set1, set2) {
//     const newSet = new Set()
//     set1.forEach((val) => {
//         if (set2.has(val)) {
//             newSet.add(val)
//         }
//     })  

//     return newSet
// }
// const res = setIntersection(set1, set2) 
// console.log(res);

// 7-masala
// let set1 = new Set([1, 2, ])
// let set2 = new Set([1, 2, 3, 4])
// function checkSetSubset(set1, set2){
//     for (let i of set1) {
//         if (!set2.has(i)) {
//             return false
//         }
//     }
//     return true
// }
// const res = checkSetSubset(set1, set2) 
// console.log(res);

// 8-masala
// let arr = [1, 2, 2, 3, 4, 4, 5]
// function removeDuplicates(arr) {
//     let set = new Set(arr)
//     console.log([...set]);
    
// }
// const res = removeDuplicates(arr)

// 9-masala
// let arr1 = [1, 5, 8];
// let arr2 = [7, 9, 10];

// function mergeArr(arr1, arr2){ 
//     let res = [...arr1, ...arr2]
//     return res
// }
// const result = mergeArr(arr1, arr2)
// console.log(result);

// 10-masala
// function concatArrays(...arr) {
//     let array = [] 
//     for (let [first, last] of arr) {
//         array.push(first, last)
//     }
//     return array
// }   
// const res = concatArrays([1, 2], [3, 4], [5, 6], [23, 45])
// console.log(res);

