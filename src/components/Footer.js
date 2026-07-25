import './Footer.css'

function Footer() {
    return (
        <footer className="footer">

            {/* <h3>React Learning Website</h3> */}
{/* 
            <p>
                Learn React step by step with easy explanations,
                practical examples, React Hooks, JSON Server, and API Calling.
            </p> */}

            <p>
                © {new Date().getFullYear()} <span style={{color: '#61dafb'}}>Coding With JD</span> - React Learning. All Rights Reserved.
            </p>

        </footer>
    );
}

export default Footer;