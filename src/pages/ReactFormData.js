import { useState } from "react";
import CodeViewer from "../components/CodeViewer";

function ReactFormData() {

    const steps = [
        {
            title: "Create Form",
            description: "Create an HTML form.",
            file: "Form.jsx",
            code: `<form>

<input type="text" name="name"/>

<button>Submit</button>

</form>`
        },
        {
            title: "Create FormData",
            description: "Create a FormData object in the submit event.",
            file: "Form.jsx",
            code: `const formData = new FormData(e.target);`
        },
        {
            title: "Read Values",
            description: "Retrieve the values from the FormData object.",
            file: "Form.jsx",
            code: `console.log(formData.get("name"));`
        },
        {
            title: "Submit Form",
            description: "Use preventDefault().",
            file: "Form.jsx",
            code: `const handleSubmit=(e)=>{

e.preventDefault();

const formData=new FormData(e.target);

console.log(formData.get("name"));

}`
        },
        {
            title: "Complete Component",
            description: "Run the following command to install JSON Server.",
            file: "Form.jsx",
            code: `function Form(){

const handleSubmit=(e)=>{

e.preventDefault();

const formData=new FormData(e.target);

console.log(formData.get("name"));

}

return(

<form onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Enter Name"
/>

<button>

Submit

</button>

</form>

)

}

export default Form;`
        }
    ];

    const [step, setStep] = useState(0);

    return (
        <div className="reactApi">

            <h1>React FormData</h1>

            <p className="intro">
                Learn how to use FormData in React forms.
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

export default ReactFormData;