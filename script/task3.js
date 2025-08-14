document.write('<h1>Задача 3</h1>')
document.write('<h2>Створити окремі функції, які для 4 чисел знаходять: 1)суму; 2)добуток; 3)середнє арифметичне; 4)мінімальне значення. </h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   let a = Number(prompt('Введіть перше число:'))
   let b = Number(prompt('Введіть друге число:'))
   let c = Number(prompt('Введіть третє число:'))
   let d = Number(prompt('Введіть четверте число:'))

   function sum(a, b, c, d) {
      return a + b + c + d
   }

   function product(a, b, c, d) {
      return a * b * c * d
   }

   function average(a, b, c, d) {
      return sum(a, b, c, d) / 4
   }

   function min(a, b, c, d) {
      return Math.min(a, b, c, d)
   }

   document.write(`Сума: ${sum(a, b, c, d)}<br>`)
   document.write(`Добуток: ${product(a, b, c, d)}<br>`)
   document.write(`Середнє арифметичне: ${average(a, b, c, d)}<br>`)
   document.write(`Мінімальне значення: ${min(a, b, c, d)}<br>`)

}


