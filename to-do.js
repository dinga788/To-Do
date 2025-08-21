const readline = require('readline-sync')

let toDo = [
    {
        id: 1,
        name: "Работа",
        doing: "Сделать проект",
        completed: false,
        prioritet: "high"
    },
    {
        id: 2,
        name: "Учеба",
        doing: "Выучить JavaScript",
        completed: true,
        prioritet: "medium"
    }
];
let nextId = 3;

const startApp = () => {
    console.log("Введите Доступные команды: show, add, delete, complete, filter completed, filter not completed, exit")

    while(true){
    const command = readline.question('\nVvedite comandu: ').toLowerCase()

    if (command === 'exit') {
      console.log('До свидания!');
      break;
    }

    switch (command){
        case 'show':
            showToDo()
            break
        case 'add':
            addToDo()
            break
        case 'delete':
            deleteToDo()
            break
        case 'complete':
            completeToDo()
            break
        case 'filter completed':
            filrComToDo()
            break
        case 'filter not completed':
            filrNotComToDo()
            break
        default:
            console.log('Не известная команда :(')
    }
}
} 

const showToDo = () => {
    console.log('========== СПИСОК ДЕЛ ==========')

    if (toDo.length === 0){
        console.log('Лентяй! Список пуст!!!')
        return
    }

    toDo.forEach((doingg) => {
        console.log(`Название: ${doingg.name}; Дело: ${doingg.doing}; Сделано: ${doingg.completed}; Приоритет: ${doingg.prioritet}`)
    })
}

const addToDo = () => {
    console.log('========== ДОБАВЛЕНИЕ НОВОГО ДЕЛА ==========')

    const name = readline.question("Vvdite nazvanie dla dela: ").trim()
    const doing = readline.question("Vvdite deystvie dla dela: ").trim()
    const prioritet = readline.question("Vvdite prioritet dla dela (low / medium / high): ").trim()

    if(name === "" || doing === "" || prioritet === ""){
        console.log("❌ Все поля должны быть заполнены!")
        return
    }

    if(prioritet != "low" & prioritet != "medium" & prioritet != "high"){
        console.log("❌ Приоритет должен быть либо low, либо medium, либо high!")
        return
    }

    const newTask = {
            id: nextId,
            name: name,
            doing: doing,
            completed: false,
            prioritet: prioritet
    }

    toDo.push(newTask)
    
    nextId++

    console.log(`✅ Дело "${name}" успешно добавлено! (ID: "${newTask.id}")`)
}

const deleteToDo = () => {

    console.log('========== УДАЛЕНИЕ ДЕЛА ==========')

    const enterId = Number(readline.question("Vvedite ID dela: "))

    const index = toDo.findIndex((indexx) => indexx.id === enterId)

    if(index < 0 || index > toDo.length){
        console.log("❌ Дело по такому id не найдено :(")
        return
    }

    toDo.splice(index, 1)

    console.log(`✅ Дело по id: "${enterId}" удалено!`)
}

const completeToDo = () => {

    console.log('========== ЗАВЕРШЕНИЕ ДЕЛА ==========')

    const enterId = Number(readline.question("Vvedite ID dela: "))

    const index = toDo.findIndex((indexx) => indexx.id === enterId)

    if(index < 0 || index > toDo.length){
        console.log("❌ Дело по такому id не найдено :(")
        return
    }

    toDo[index].completed = true
    toDo[index].prioritet = "low"

    console.log(`✅ Дело по id: "${enterId}" завершено!`)
}

const filrComToDo = () => {

    console.log('========== ФИЛЬТР ПО ЗАВЕРШЕННЫМ ДЕЛАМ ==========')

    const filTrue = toDo.filter((do_it) => do_it.completed === true)

    filTrue.map((doingg) => {
        console.log(`Название: ${doingg.name}; Дело: ${doingg.doing}; Сделано: ${doingg.completed}; Приоритет: ${doingg.prioritet}`)
    })
}

const filrNotComToDo = () => {

    console.log('========== ФИЛЬТР ПО НЕ ЗАВЕРШЕННЫМ ДЕЛАМ ==========')

    const filTrue = toDo.filter((do_it) => do_it.completed === false)

    filTrue.map((doingg) => {
        console.log(`Название: ${doingg.name}; Дело: ${doingg.doing}; Сделано: ${doingg.completed}; Приоритет: ${doingg.prioritet}`)
    })
}

startApp()