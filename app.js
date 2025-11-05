const clockContainer = document.querySelector('.clock')
const weekDay = document.querySelector('.week-day')
const currentDate = document.querySelector('.date')

const weekDayNames = [
   'Domingo',
   'Segunda-feira',
   'Terça-feria',
   'Quarta-feira',
   'Quinta-feira',
   'Sexta-feira',
   'Sábado'
]

const monthNames = [
   'Janeiro',
   'Fevereiro',
   'Março',
   'Abril',
   'Maio',
   'Junho',
   'Julho',
   'Agosto',
   'Setembro',
   'Outubro',
   'Novembro',
   'Dezembro',
]

const formatDateUnit = unit => String(unit).length === 1 ? `0${unit}` : unit

const createSeparatedHTML = (values, separator) => {
   const htmlUnits = values.map(value =>
      `<span>${formatDateUnit(value)}</span>`
   )

   return htmlUnits.join(` ${separator} `);
}

const getClockHTML = (hours, minutes, seconds) => 
   createSeparatedHTML([hours, minutes, seconds], ':')

const getDateHTML = (day, month, year) => 
   createSeparatedHTML([day, month, year], 'de')

const updateClock = date => {
   const hours = date.getHours()
   const minutes = date.getMinutes()
   const seconds = date.getSeconds()

   clockContainer.innerHTML = getClockHTML(hours, minutes, seconds)
}

const updateDate = date => {
   const day = date.getDate()
   const month = monthNames[date.getMonth()]
   const year = date.getFullYear()

   currentDate.innerHTML = getDateHTML(day, month, year)
}

const updateDisplay = () => {
   const present = new Date();

   updateClock(present);
   weekDay.innerHTML = `<span>${weekDayNames[present.getDay()]}</span>`
   updateDate(present);
}

setInterval(updateDisplay, 1000)
