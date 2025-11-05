import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'


const TaskInput = ({ onTaskSubmit, children, input, onInputChange }) => {
  return (
    <form className='input-form' onSubmit={onTaskSubmit}>
      <input
        type="text"
        id="taskInput"
        onChange={onInputChange}
        autoComplete= {false}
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
  console.log('task comp rendered')
  var isClicked = false
  const handleTaskCheck = ()=>{
    isClicked = !isClicked
    console.log(isClicked)
  }
  return(
    <li className='task-li'>
      <div>
        <input type='checkbox' id={`task-${item.taskName}`}value = {item.taskName} onChange = {handleTaskCheck}/>
        <label
          htmlFor= {`task-${item.taskName}`}
          style={ isClicked? {textDecoration: 'line-through'}: {textDecoration: 'none'}}>
            {item.taskName}
        </label> 
      </div>
      <span>
        <button className='remove-btn' onClick={() => {onRemoveItem(item)}}>Remove</button>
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

  const handleInputClearing = (event)=>{
    const formElement = event.target
    const inputElement = formElement.children[0] //First form child
    inputElement.value = ""
  }

  const handleTaskSubmit = (event)=>{
    setTodoList([{
      taskName: input,
      id: Date.now()
    },...todoList])

    handleInputClearing(event)

    event.preventDefault() 
  }

  const handleRemoveItem = (item)=> {
    const filteredTodoList = todoList.filter((task) => task.id !== item.id)
    setTodoList(filteredTodoList)
  }
  

  return (
    <div>
      <h1 className='primary-header'>Todo App</h1>
      <TaskInput
        input={input}
        onInputChange={handleInputChange}
        onTaskSubmit={handleTaskSubmit}
      ></TaskInput>

      <List list = {todoList} onRemoveItem = {handleRemoveItem}></List>
    </div>
  )
}

export default App
