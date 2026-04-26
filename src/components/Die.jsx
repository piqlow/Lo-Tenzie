import "./Die.css";

function Die(props) {
  return (
    <button
      onClick={props.hold}
      className="die"
      style={{ backgroundColor: props.isHeld ? "#59E391" : null }}
    >
      {props.value}
    </button>
  );
}

export default Die;
