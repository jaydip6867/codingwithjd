import React, { useState } from "react";
import CodeViewer from "../components/CodeViewer";

function JsonAPI() {

    const steps = [
        {
            title: "What is JSON API?",
            description:
                "JSON Server automatically creates REST API from db.json file.",
            file: "API URL",
            language: "text",
            code:
                `http://localhost:3001/users`
        },
        {
            title: "GET API",
            description:
                "GET API is used to fetch data from server.",
            file: "Browser",
            language: "text",
            code:
                `GET

http://localhost:3001/users`
        },
        {
            title: "GET API Response",
            description:
                "Server returns JSON data.",
            file: "Response.json",
            language: "json",
            code:
                `[
 {
   "id":1,
   "name":"Rahul",
   "city":"Ahmedabad"
 },
 {
   "id":2,
   "name":"Amit",
   "city":"Surat"
 }
]`
        },
        {
            title: "POST API",
            description:
                "POST API is used to create new data.",

            file: "Request",
            language: "json",
            code:
                `POST

http://localhost:3001/users


Body:

{
 "name":"Jay",
 "city":"Rajkot"
}`
        },
        {
            title: "DELETE API",
            description:
                "DELETE API removes data from server.",
            file: "Request",
            language: "text",
            code:
                `DELETE
http://localhost:3001/users/1`
        }

    ];

    const [currentStep, setCurrentStep] = useState(0);

    return (
        <div className="jsonApiPage">
            <h1>
                JSON API
            </h1>
            <p className="intro">
                Learn how to use JSON Server REST APIs with React JS.
            </p>
            <div className="stepBox">
                <h2>
                    Step {currentStep + 1} :
                    {" "}
                    {steps[currentStep].title}
                </h2>
                <p>
                    {steps[currentStep].description}
                </p>
                <CodeViewer
                    file={steps[currentStep].file}
                    code={steps[currentStep].code}
                />
                <div className="buttons">
                    <button
                        disabled={currentStep === 0}
                        onClick={() =>
                            setCurrentStep(currentStep - 1)
                        }
                    >
                        Previous
                    </button>
                    <button
                        disabled={
                            currentStep === steps.length - 1
                        }
                        onClick={() =>
                            setCurrentStep(currentStep + 1)
                        }
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    )
}

export default JsonAPI;