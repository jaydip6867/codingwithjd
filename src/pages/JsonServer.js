import React, { useState } from "react";
import CodeViewer from "../components/CodeViewer";

function JsonServer() {

    const steps = [
        {
            title: "Install JSON Server",
            description:
                "JSON Server install karva mate niche no command run karo.",
            file: "Terminal",
            language: "bash",
            code:
                `npm install json-server`
        },
        {
            title: "Create db.json",
            description:
                "Project root ma db.json file create karo.",
            file: "db.json",
            language: "json",
            code:
                `{
    "users":[
        {
        "id":1,
        "name":"Rahul"
        }
    ]
}`
        },
        {
            title: "Start JSON Server",
            description:
                "JSON server start karo.",
            file: "Terminal",
            language: "bash",
            code:
                `npx json-server --watch db.json --port 3001`
        }
    ];

    const [currentStep, setCurrentStep] = useState(0);

    return (
        <div className="jsonPage">
            <h1>
                JSON Server
            </h1>
            <p className="intro">
                Create fake REST API and connect with React JS.
            </p>
            <div className="stepBox">
                <h2>
                    Step {currentStep + 1} :
                    {steps[currentStep].title}
                </h2>
                <p>
                    {steps[currentStep].description}
                </p>
                <CodeViewer
                    file={steps[currentStep].file}
                    language={steps[currentStep].language}
                    code={steps[currentStep].code}
                />
                <div className="buttons">
                    <button
                        disabled={currentStep === 0}
                        onClick={() => setCurrentStep(currentStep - 1)}
                    >
                        Previous
                    </button>
                    <button
                        disabled={currentStep === steps.length - 1}
                        onClick={() => setCurrentStep(currentStep + 1)}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    )
}

export default JsonServer;