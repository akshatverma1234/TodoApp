import style from "./List.module.css"

function List(props) {
  return (
    <>
      <div
        onClick={() => {
          props.toggleDone(props.id)
        }}
      >
        <li
          style={{
            textDecoration: props.done ? "line-through" : "none",
            cursor: "pointer",
          }}
          className={`${style.li}`}
        >
          {props.text}
          <img
            src="./bin.png"
            style={{ height: "25px", width: "30px" }}
            onClick={(e) => {
              e.stopPropagation()
              props.onChecked(props.id)
            }}
            alt="Delete"
          />
        </li>
      </div>
    </>
  )
}

export default List
