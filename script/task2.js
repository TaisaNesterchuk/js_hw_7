document.write('<h1>Задача 2</h1>')
document.write('<h2>Створити функцію, яка за номером дня дозволяє з’ясувати чи є цей день робочим.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {
   let day = parseInt(prompt('Введіть номер дня тижня (1-7):'))

   function isWorkingDay(day) {
      return (day >= 1 && day <= 5) ? 'Цей день робочий.' : 'Цей день вихідний.'
   }
   document.write(isWorkingDay(day))
}
