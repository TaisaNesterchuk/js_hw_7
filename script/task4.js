document.write('<h1>Задача 4</h1>')
document.write('<h2>Створити функцію, яка для 3 заданих чисел знаходить одночасно декілька результатів: кількість парних, кількість додатних, кількість більших за 100. </h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   let a = Number(prompt('Введіть перше число:'))
   let b = Number(prompt('Введіть друге число:'))
   let c = Number(prompt('Введіть третє число:'))

   let evenCount = 0
   let positiveCount = 0
   let over100Count = 0

   function getNumberCounts(a, b, c) {
      if (a % 2 === 0) evenCount++
      if (a > 0) positiveCount++
      if (a > 100) over100Count++
      if (b % 2 === 0) evenCount++
      if (b > 0) positiveCount++
      if (b > 100) over100Count++
      if (c % 2 === 0) evenCount++
      if (c > 0) positiveCount++
      if (c > 100) over100Count++

         return evenCount, positiveCount, over100Count
   }

   getNumberCounts(a, b, c)

   document.write(`Кількість парних: ${evenCount}<br>`)
   document.write(`Кількість додатних: ${positiveCount}<br>`)
   document.write(`Кількість більших за 100: ${over100Count}<br>`)

}


