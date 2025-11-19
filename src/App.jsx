import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'


const TaskInput = ({ onTaskSubmit, input, onInputChange }) =>(
  <form className='input-form' onSubmit={onTaskSubmit}>
    <input
      type="text"
      id="taskInput"
      value={input}
      onChange={onInputChange}
      autoComplete="off"
    />
    <button type="submit" disabled={!input}>Add</button>
  </form>
);

const List = ({list, onRemoveItem, completedTasks, numberOfTasks, onTaskComplete}) =>{

  return(
  <>
    <ul>
      {list.map((item) =>
        <Task key = {item.id} item = {item} onRemoveItem = {onRemoveItem} onTaskComplete= {onTaskComplete} ></Task>
      )}
    </ul>

    <TaskCounter numberOfTasks = {numberOfTasks} completedTasks = {completedTasks}></TaskCounter>
  </>
  )
}

const TaskCounter = ({ numberOfTasks, completedTasks }) =>(
  <>
    <p>{completedTasks} of {numberOfTasks} completed</p>
  </>
  
)

const Task =  ({item, onRemoveItem, onTaskComplete}) =>{
  const [isChecked, setIsChecked] = useState(false)
  const handleTaskCheck = ()=>{
    setIsChecked(prev =>{
      const newChecked = !prev
      onTaskComplete(newChecked)
      
      return newChecked
    })
    
  }
  console.log(`task state: ${isChecked}`)
  return(
    <li className='task-li'>
      <div>
        <input
          type='checkbox'
          id={`task-${item.id}`}
          value={item.taskName}
          checked = {isChecked}
          onChange={handleTaskCheck}
        />
        <label
          htmlFor= {`task-${item.id}`}
          style={ isChecked? {textDecoration: 'line-through'}: {textDecoration: 'none'}}>
            {item.taskName}
        </label>
      </div>
      <span>
        <button className='remove-btn' onClick={() => {onRemoveItem(item)}}>X</button>
      </span>
    </li>
  )
}


const App = () => {
  console.log('App running')
  const [todoList, setTodoList] = useState([])

  const [input, setInput] = useState('')
  const handleInputChange  = (event) => {
    setInput(event.target.value)
  }

  const handleTaskSubmit = (event)=>{
    event.preventDefault()

    setTodoList([{ 
      taskName: input,
      id: Date.now()
    },...todoList])

    // clear the controlled input
    setInput('')
  }

  const handleRemoveItem = (item)=> {
    const filteredTodoList = todoList.filter((task) => task.id !== item.id)
    setTodoList(filteredTodoList)
  }
  

  const [tasksCompleted, setTasksCompleted] = useState(0)
  const handleTaskComplete = (isChecked) =>{
    if (isChecked) setTasksCompleted(prev => prev+1);
    else setTasksCompleted(prev => prev - 1)
  }
  console.log(`the completed task: ${tasksCompleted}`)
  
  return (
    <>
      <h1 className='primary-header'>Todo App</h1>
      <TaskInput
        input={input}
        onInputChange={handleInputChange}
        onTaskSubmit={handleTaskSubmit}
      ></TaskInput>

      <List 
        list = {todoList} 
        onRemoveItem = {handleRemoveItem} 
        numberOfTasks = {todoList.length} 
        completedTasks = {tasksCompleted} 
        onTaskComplete = {handleTaskComplete}
      ></List>
    </>
  )
}

export default App
