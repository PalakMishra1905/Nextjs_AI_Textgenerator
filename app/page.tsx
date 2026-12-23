"use client"
import { useState } from "react";
import {generateTextAction} from "@/app/actions/aiActions"
import ReactMarkdown from "react-markdown"

export default function Home() {

  const [prompt, setPrompt] = useState<string>("")
  const [output, setOutput] = useState<string>("")

  const handleSendPrompt =  async()=>{
      const response = await generateTextAction(prompt)
      setOutput(response)
  }
  return (
    <main className="flex w-full h-screen flex-col items-center overflow-hidden">
      
      <div className="flex-1 w-full overflow-y-auto px-24 py-6">
        {output && (
          <div className="w-full">
            <h1 className="text-2xl font-bold mb-4">AI Response :</h1>
            <ReactMarkdown>{output}</ReactMarkdown>
          </div>
        )}
      </div>

      <div className="input-area shrink-0 w-full px-24 py-4 pb-6 bg-background flex items-center justify-between">

        <input type="text" 
          placeholder="Type your message" 
          className="border p-2 rounded-md w-[80%] bg-background" 
          value={prompt} onChange={(e)=>setPrompt(e.target.value)}/>

        <button 
          onClick={handleSendPrompt}
          className="bg-neutral-700 text-white rounded-md w-[18%] 
          cursor-pointer ml-4 p-2">
          send
        </button>

      </div>
    </main>
  );
}
