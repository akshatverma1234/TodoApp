import React, { useState } from "react"
import List from "./components/List"
import Heading from "./components/Heading"
import Input from "./components/Input"

function App() {
  // State to manage the list of tasks.
  const [items, setItems] = useState([])

  // State to control the visibility of the input form.
  const [showForm, setShowForm] = useState(false)

  // Function to delete a task..
  function deleteitem(id) {
    setItems((prevValue) => {
      return prevValue.filter((item, index) => index !== id)
    })
  }

  // Function to toggle the completion status of a task.
  function toggleDone(id) {
    setItems((prevItems) =>
      prevItems.map((item, index) =>
        index === id ? { ...item, done: !item.done } : item
      )
    )
  }

  // Function to add a new task to the list,and also ensuring it isn't an empty string.
  function additem(inputText) {
    if (inputText.trim() !== "") {
      setItems((prevValue) => {
        return [...prevValue, { text: inputText, done: false }]
      })
    }
  }

  return (
    <div className="container">
      {/* Heading component*/}
      <Heading onSet={setShowForm}></Heading>

      {/* Conditionally render the input form if showForm is true */}
      {showForm && <Input onAdd={additem}></Input>}

      <div>
        <ul>
          {/* Loop through the items and render each one as a List component */}
          {items.map((todoitem, index) => (
            <List
              key={index}
              id={index}
              text={todoitem.text}
              done={todoitem.done}
              onChecked={deleteitem}
              toggleDone={toggleDone}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
