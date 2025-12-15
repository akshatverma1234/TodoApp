function Heading(props) {
  return (
    <>
      <div className="heading">
        {/* This is the Title of the application */}
        <h1>To-Do List</h1>

        <img
          src="./add.png"
          className="plus"
          onClick={() => {
            // Toggle the form visibility when the plus icon is clicked.
            props.onSet((prevShowForm) => !prevShowForm)
          }}
          alt="Add"
        />
      </div>
    </>
  )
}

export default Heading
