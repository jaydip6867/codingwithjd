import { useState } from "react";
import CodeViewer from "../components/CodeViewer";

function ReactUseState() {

    const steps = [
        {
            title: "Import useState",
            description: "React mathi useState import karo.",
            file: "Counter.jsx",
            code: `import { useState } from "react";`
        },
        {
            title: "Create State",
            description: "State variable create karo.",
            file: "Counter.jsx",
            code: `const [count, setCount] = useState(0);`
        },
        {
            title: "Update State",
            description: "Button click thi state update karo.",
            file: "Counter.jsx",
            code: `button onClick={() => setCount(count + 1)}>
Increment
</button>`
        },
        {
            title: "Display State",
            description: "State screen par display karo.",
            file: "Counter.jsx",
            code: `<h2>Count : {count}</h2>`
        },
        {
            title: "Complete Component",
            description: "Complete useState Example.",
            file: "Counter.jsx",
            code: `import { useState } from "react";

function Counter(){

const [count,setCount]=useState(0);

return(

<>

<h2>Count : {count}</h2>

<button onClick={()=>setCount(count+1)}>
Increment
</button>

</>

)

}

export default Counter;`
        }
    ];

    const [step, setStep] = useState(0);

    return (
        <div className="reactApi">
            <h1>React useState</h1>
            <p className="intro">
                Learn how to create and update state using useState Hook.
            </p>
            <div className="stepBox">
                <h2>Step {step + 1} : {steps[step].title}</h2>

                <p>{steps[step].description}</p>
                <CodeViewer
                    file={steps[step].file}
                    code={steps[step].code}
                />
                <div className="buttons">

                    <button
                        disabled={step === 0}
                        onClick={() => setStep(step - 1)}
                    >
                        Previous
                    </button>

                    <button
                        disabled={step === steps.length - 1}
                        onClick={() => setStep(step + 1)}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ReactUseState;