import Image from "next/image";

export default function Home() {
  return (
    <main className="flex w-screen h-screen flex-col items-center px-24 py-2
    justify-between">
      <div className="input-area fixed bottom-6 px-24 py-2 flex items-center justify-between w-full">

        <input type="text" placeholder="Type your message" className="border p-2 rounded-md w-[80%]" />
        <button className="bg-neutral-700 text-white rounded-md w-[18%] cursor-pointer ml-4 p-2">
          send</button>
      </div>
    </main>
  );
}
