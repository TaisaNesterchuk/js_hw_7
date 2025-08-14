document.write('<h1>Задача 6</h1>')
document.write('<h2>Створити функцію, яка створює таблицю з вказаною кількістю рядків і стовпців (таблиця заповнюється заданим фіксованим повідомленням).</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   let rows = prompt('Введіть кількість рядків:')
   let cols = prompt('Введіть кількість стовпців:')
   let message = prompt('Введіть повідомлення для заповнення таблиці:')

   function createTable(rows, cols, message) {
      let table = '<table border="1">'
      for (let i = 0; i < rows; i++) {
         table += '<tr>'
         for (let j = 0; j < cols; j++) {
            table += `<td>${message}</td>`
         }
         table += '</tr>'
      }
      table += '</table>'
      return table
   }

   document.write(createTable(rows, cols, message))

}


