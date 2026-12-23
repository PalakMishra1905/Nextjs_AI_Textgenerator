"use client"
import { useState } from "react";
import {generateTextAction} from "@/app/actions/aiActions"

export default function Home() {

  const [prompt, setPrompt] = useState<string>("")
  const [output, setOutput] = useState<string>("")

  const handleSendPrompt =  async()=>{
      const response = await generateTextAction(prompt)
      setOutput(response)
  }
  return (
    <main className="flex w-screen h-screen flex-col items-center px-24 py-2
    justify-between">

    {output && (
      <div>
        <h1 className="text-2xl font-bold mb-4">AI Response :</h1>
        <p>{output}</p>
      </div>
    )}

      <div className="input-area fixed bottom-6 px-24 py-2 flex items-center justify-between w-full">

        <input type="text" 
          placeholder="Type your message" 
          className="border p-2 rounded-md w-[80%]" 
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
