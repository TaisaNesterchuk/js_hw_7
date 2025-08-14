document.write('<h1>Задача 8</h1>')
document.write('<h2>Створити функцію, яка виводить банер. У функцію передаються: зображення, заголовок та посилання, куди переходимо при кліку на зображення (тег img повине знаходитись у середині тега a: <a> <img src=”шлях”> </a>)</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   let image = prompt('Введіть шлях до зображення:')
   let title = prompt('Введіть заголовок банеру:')
   let link = prompt('Введіть посилання для переходу:')

   function createBanner(image, title, link) {
      return `<a href="${link}"><img src="${image}"alt="${title}"></a><h2>${title}</h2>`
   }

   document.write(createBanner(image, title, link))

}


