const input = document.getElementById('text')
const btn = document.getElementById('btn')
const list = document.getElementById('listText')

btn.addEventListener('click', function(){
  const listText = input.value.trim()

  if(listText === ''){
    return
  }

  const li = document.createElement('li')
  li.textContent = listText

  li.addEventListener('click', function(){
    li.classList.toggle('done')
  })

  const deleteBtn = document.createElement('button')
  deleteBtn.textContent = 'Delete'
  deleteBtn.style.justifyItems = 'end'
  deleteBtn.style.background = 'red'
  deleteBtn.style.width = '50px'
  deleteBtn.style.color = 'white'

  deleteBtn.addEventListener('click', function(){
    li.remove()
  })

  li.appendChild(deleteBtn)
  list.appendChild(li)

  input.value = ''
})
