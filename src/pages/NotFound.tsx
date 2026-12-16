import { useContext } from "react";
import { Commands } from "../context/actions";
import { Next, Title } from "../components/Common";
export default function NotFound() {
  return (
    <>
      <Title
        tag="Error 404"
        title="Route not found"
        desc="This path doesn’t match a page in my portfolio."
      />
      <div className="buttons">
        <Next to="/">Return Home</Next>
        <Next to="/projects">Explore Projects</Next>
        <button className="btn" onClick={useContext(Commands).open}>
          Open command palette
        </button>
      </div>
    </>
  );
}
