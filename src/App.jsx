import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'


const TaskInput = ({ onTaskSubmit, children, input, onInputChange }) => {
  return (
    <form className='todo-input-form' onSubmit={onTaskSubmit}>
      <label htmlFor="taskInput">{children}</label>
      <input
        type="text"
        id="taskInput"
        onChange={onInputChange}
      />
      <button type="submit" disabled={!input}>Add</button>
    </form>
  );
};

const List = ({list, onRemoveItem}) =>{
  console.log('List comp rendered')
  return (
    <ul>
      {list.map((item) =>
        <Task key = {item.id} item = {item} onRemoveItem = {onRemoveItem}></Task>
      )}
    </ul>
  )
}

const Task =  ({item, onRemoveItem}) =>{
  console.log('Task comp rendered')
  return(
    <li>
      <label htmlFor= {`task-${item.taskName}`}>{item.taskName}</label> 
      <input type='checkbox' id={`task-${item.taskName}`}value = {item.taskName}/>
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
  const handleInputChange  = (event) => {
    setInput(event.target.value)
  }

  const handleTaskSubmit = (event)=>{
    setTodoList([...todoList,{
      taskName: input,
      id: Date.now()
    }])
    event.preventDefault() 
  }

  const handleRemoveItem = (item)=> {
    const filteredTodoList = todoList.filter((task) => task.id !== item.id)
    setTodoList(filteredTodoList)
  }
  

  return (
    <div>
      <TaskInput
        input={input}
        onInputChange={handleInputChange}
        onTaskSubmit={handleTaskSubmit}
      >
        Enter your task:
      </TaskInput>
      <p>Currently Typing: <strong>{input}</strong></p>
      <hr />

      <List list = {todoList} onRemoveItem = {handleRemoveItem}></List>
    </div>
  )
}

export default App
