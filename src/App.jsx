import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'


const TaskInput = ({onInputChange,onTaskSubmit,children, taskName}) =>{ 
  {console.log('Task input comp rendered')}
  return(
    <form className='todo-input-form' onSubmit={onTaskSubmit}>
        <label htmlFor="taskInput">{children}</label>
        <input type="text" id= 'taskInput' onChange={onInputChange}/>
        <button type='submit' disabled = {!taskName}>Add</button>
    </form>

  )
}
const List = ({list, onRemoveItem}) =>{
  console.log('List comp rendered')
  return (
    <ul>
      {list.map((task) =>
        <Task key = {task.id} item = {task.taskName} onRemoveItem = {onRemoveItem}></Task>
      )}
    </ul>
  )
}

const Task =  ({item, onRemoveItem}) =>{
  console.log('Task comp rendered')
  return(
    <li>
      <label htmlFor= {`task-${item}`}>{item}</label> 
      <input type='checkbox' id={`task-${item}`} value={item}/>
      <span>
        <button onClick={() => {onRemoveItem(item)}}>Remove Task</button>
      </span>
    </li>
  )
}


const App = () => {
  console.log('App running')

  const [todoList, setTodoList] = useState([])

  const [input, setInput] = useState('')
  const handleTaskInput = (event) =>{
    setInput(event.target.value)
  }

  const [task,setTask] = useState(input)
  const handleTaskSubmit = (event)=>{
    setTask(input)
    event.preventDefault()
    setTodoList(...todoList,{
      taskName: task,
      id: Date.now()
    })
    
  }

  const handleRemoveItem = (item)=> {
    const filteredTodoList = todoList.filter((task) => {
      task.taskName !== item
    })
    setTodoList(filteredTodoList)
  }
  

  return (
    <div>
      <TaskInput taskName = {input} onInputChange = {handleTaskInput} onTaskSubmit = {handleTaskSubmit}>
        Enter your task: 
      </TaskInput>

      <hr />

      <List list = {todoList} onRemoveItem = {handleRemoveItem}></List>
    </div>
  )
}

export default App
