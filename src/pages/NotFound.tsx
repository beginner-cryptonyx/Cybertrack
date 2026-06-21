import { HomeIcon } from "lucide-react";


export default function NotFound() {
  return (
    <div className="text-5xl pt-32 h-screen mx-10 text-center">
      <h1 className="font-semibold">Oops! Page Not Found!</h1>
      <p className="text-lg text-gray-300">Book a meeting to discuss your needs and goals. Get in touch</p>
      <h1 className="text-9xl font-black bg-linear-to-br from-red-300 to-red-800 bg-clip-text text-transparent w-fit mx-auto">404</h1>
      <div className="flex flex-col">
          <button className="px-10 flex"><HomeIcon></HomeIcon>Back to Home</button>
          <button className="px-10">Reach Us</button>
      </div>
    </div>
  );
}
