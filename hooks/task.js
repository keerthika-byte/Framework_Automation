// TASK-1:
let number = [10,20,30,40]
let string = ['Hi','hello','bye']
//1.Get the first element of an array.
console.log(number[0])
//2.Get the last element of an array.
console.log(number[number.length-1])
//3.Add an element at the beginning of an array.
number.unshift(100)
console.log(number)
//4.Add an element at the end of an array.
number.push(50)
console.log(number)
//5.Remove the first element from an array.
number.splice(0,1)
console.log(number)
//6.Remove the last element from an array.  
console.log(number.length)
number.splice([number.length-1],1)
console.log(number)
//7.Join all array elements into a string separated by commas.
console.log(number.join(','))
// 8.Convert a string into an array.
let a ='hello'
console.log(a.split(''))
// 9.Merge two arrays.
console.log(number.concat(a))
// 10.Reverse an array using built-in methods.
number.reverse()
console.log(number)
// 11.Sort an array in ascending order using built-in methods.
number.sort()
console.log(number)


// TASK-2:
// Create an array called fruits with the following values:
// Apple, Banana, Mango, Orange, Grapes
let fruits = ['Apple', 'Banana', 'Mango', 'Orange', 'Grapes']
// Then perform the following operations:
// 1. push() - Add "Pineapple" to the end of the array.
fruits.push('Pineapple')
console.log(fruits)
// 2. pop() - Remove the last fruit from the array.
fruits.pop([fruits.length-1])
console.log(fruits)
// 3. unshift() - Add "Watermelon" to the beginning of the array.
fruits.unshift('Watermelon')
console.log(fruits)
// 4. shift() - Remove the first fruit from the array.
fruits.shift(fruits[0])
console.log(fruits)
// 5. slice()-Create a new array containing only
// 6. splice() –Remove "Mango" from the array using splice().
fruits.splice(2,1)
console.log(fruits)
// 7. splice() –Add "Kiwi" between Banana and Orange.
fruits.splice(2,0,'Kiwi')
console.log(fruits)
// 8. splice() – Replace "Orange" with "Papaya" using splice()
fruits.splice(3,1,'Papaya')
console.log(fruits)
