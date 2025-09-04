import { useState, useEffect, useActionState } from 'react'
import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor"
import Prism from "prismjs";
import Markdown from "react-markdown";
import axios from 'axios';
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [code, setCode] = useState(`function sum(){
     return 1+1;
}`);

  const [review, setReview] = useState(``)

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Prism.highlightAll();
  })

  async function reviewCode() {
    setLoading(true); 
    setReview("");  
    try {
      const response = await axios.post('http://localhost:3000/ai/get-review', {
        code: code
      })
      setReview(response.data);
    } catch (error) {
      setReview("❌ Error fetching review");
    } finally {
      setLoading(false); 
    }
  }
  return (
    <>
      <main>
        <div className="left">
          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => Prism.highlight(code, Prism.languages.javascript, "javascript")}
              padding={10}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                borderRadius: "5px",
                height: "100%",
                width: "100%",
                margin: "0%",
              }}
            />
          </div>
          <div
            onClick={reviewCode}
            className="review">Review</div>
        </div>

        <div className="right">
           {loading ? (  
            <div className="loader">⏳ Loading...</div>
          ) :(
          <Markdown>{review}</Markdown>
          )}
        </div>
      </main>
    </>
  )
}

export default App
