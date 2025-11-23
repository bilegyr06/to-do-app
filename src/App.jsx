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

const List = ({list, onRemoveItem, completedTasks, numberOfTasks, onToggleComplete, onAllComplete}) =>{

  return(
  <>
    <ul>
      {list.map((item) =>
        <Task key = {item.id} item = {item} onRemoveItem = {onRemoveItem} onToggleComplete= {onToggleComplete} ></Task>
      )}
    </ul>

    {(numberOfTasks === completedTasks && list.length !== 0) ?(<div className='clear-btn-container'><button onClick={onAllComplete}>Clear tasks</button></div>) : ''}

    <TaskCounter numberOfTasks = {numberOfTasks} completedTasks = {completedTasks}></TaskCounter>
  </>
  )
}

const Task =  ({item, onRemoveItem, onToggleComplete}) =>{
  const handleTaskCheck = ()=>{
    onToggleComplete(item.id)
  }
  console.log(`task state: ${item.isCompleted}`)
  return(
    <li className='task-li'>
      <div>
        <input
          type='checkbox'
          id={`task-${item.id}`}
          value={item.taskName}
          checked = {item.isCompleted}
          onChange={handleTaskCheck}
        />
        <label
          htmlFor= {`task-${item.id}`}
          style={ item.isCompleted ? {textDecoration: 'line-through'}: {textDecoration: 'none'}}>
            {item.taskName}
        </label>
      </div>
      <span>
        <button className='remove-btn' onClick={() => {onRemoveItem(item)}}>X</button>
      </span>
    </li>
  )
}

const TaskCounter = ({ numberOfTasks, completedTasks }) =>(
  <>
    {numberOfTasks ? (<p className = 'task-counter'>{completedTasks} of {numberOfTasks} completed</p>)
     : (<p className='task-counter'>Start adding tasks</p>)}
  </>
  
)

const useStorageState = (key, initialState) => {
  const [list, setList] = useState(JSON.parse(localStorage.getItem(key)) || initialState)

  useEffect(() => {
   localStorage.setItem(key, JSON.stringify(list))
  }, [list, key])

  return [list, setList]
}

const App = () => {
  const [todoList, setTodoList] = useStorageState('todoList', [])

  const [input, setInput] = useState('')
  const handleInputChange  = (event) => {
    event.target.value !== ' ' ? setInput(event.target.value): ''
  }

  const handleTaskSubmit = (event)=>{
    event.preventDefault()

    setTodoList([{ 
      taskName: input,
      id: Date.now(),
      isCompleted: false
    },...todoList])

    // clear the controlled input
    setInput('')
  }

  const handleRemoveItem = (item)=> {
    const filteredTodoList = todoList.filter((task) => task.id !== item.id)
    setTodoList(filteredTodoList)
  }
  
  const handleToggleComplete = (id) =>{ //issue fixed: using the => with the {}
    setTodoList(prevList =>             // was not returning the value computed in so it was removed
      prevList.map(task =>
        task.id === id ? {...task, isCompleted: !task.isCompleted} : task
      )
    )
  }

  const handleAllComplete = () => {
    setTodoList([])
  }

  const totalTasks = todoList.length;
  const tasksCompleted = todoList.filter(task => task.isCompleted).length;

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
        numberOfTasks = {totalTasks} 
        completedTasks = {tasksCompleted} 
        onToggleComplete={handleToggleComplete}
        onAllComplete = {handleAllComplete}
      ></List>
    </>
  )
}

export default App
