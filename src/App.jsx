import MyButton from "./MyButton";
import {NewButton} from './NewButton';  //Two different type of export and import
import Hello from "./Hello";
import Random from "./Random";

function App() {
  return <div>
    <h1>
    I am a React Developer
    </h1>
    <MyButton/>
    <NewButton></NewButton>
    <Hello></Hello>
    <Random></Random>
    <Random></Random>
    <Random></Random>
    <Random></Random>
    <Random></Random>
    <Random></Random>
    </div>
}

export default App; // Functional comonent