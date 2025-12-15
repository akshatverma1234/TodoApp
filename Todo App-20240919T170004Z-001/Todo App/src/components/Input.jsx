import React, { useState } from "react"

function Input(props) {
  // State to manage the value of the input text.
  const [inputText, setInputText] = useState("")

  // Function to handle the input change and update the state with the new value.
  function todoitem(event) {
    const newitem = event.target.value
    setInputText(newitem) // Update the state with the new input.
  }

  // Function to handle the "Enter" key and add the task.
  function handleKeyDown(event) {
    if (event.key === "Enter") {
      props.onAdd(inputText)
      setInputText("")
    }
  }

  return (
    <>
      <div className="form">
        {/* Input field to capture the task, controlled by inputText state */}
        <input
          type="text"
          value={inputText}
          onChange={todoitem}
          onKeyDown={handleKeyDown}
        />

        {/* Button to add the task by calling the parent component's onAdd function */}
        <button
          className="btn btn-primary"
          type="submit"
          onClick={() => {
            props.onAdd(inputText) // Add the task when the button is clicked.
            setInputText("") // It Clears the input field.
          }}
        >
          <span>Add</span>
        </button>
      </div>
    </>
  )
}

export default Input
