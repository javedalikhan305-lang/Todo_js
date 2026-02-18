let form = document.querySelector('form')
let input = document.querySelector('input')
let ul = document.querySelector('ul')





const saveTodo = (evt) => {
    evt.preventDefault()
    let li = document.createElement('li')
    li.className = "border border-gray-300 p-4 rounded-md flex items-center justify-between my-2"
    let h1 = document.createElement('h1')
    h1.className = "text-xl font-semibold"
    h1.innerText = input.value
    li.appendChild(h1)
    let delBtn = document.createElement('button')
    delBtn.className = "delete bg-red-500 cursor-pointer font-bold hover:bg-red-600 p-2 text-sm rounded-md text-white"
    delBtn.innerText = "Delete"
    li.appendChild(delBtn)
    ul.appendChild(li)
    form.reset()
}


form.addEventListener("submit", saveTodo)


const removeTodo = (evt) => {
    if (evt.target.className.includes("delete")) {
        ul.removeChild(evt.target.parentElement)
    }
}

ul.addEventListener("click", removeTodo)