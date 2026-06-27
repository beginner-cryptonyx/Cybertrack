import { useState } from "react";
import type { ReactNode } from "react";

interface VerticalTabsProps {
  items: { title: string; content: ReactNode }[];
}

export default function VerticalTabs({ items }: VerticalTabsProps) {
  const [selected, setSelected] = useState(0);

  const current = items[selected];
  return (
    <div className="flex items-stretch p-5 bg-white m-2">
      {/* Left Column: Tabs */}
      <div className="flex flex-col items-center justify-center flex-1 bg-white px-1">
        {items.map((item, i) => {
          return (
            <button
              type="button"
              className={`py-3 px-2 w-full border border-black/50 my-1 mx-10 border-l-4 cursor-pointer transition-all duration-300  rounded-md ${
                selected === i ? "bg-gray-200 border-l-primary" : "hover:border-l-primary-hover hover:bg-gray-100"
              }`}
              onClick={() => setSelected(i)}
              key={item.title}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      {/* Right Column: Content Area */}
      {/* Fixed the typo to items-stretch and changed flex-3 to flex-[3] */}
      <div className="flex flex-col items-stretch flex-3 bg-gray-200 mx-5 p-20">
        {current.content}
      </div>
    </div>
  );
}