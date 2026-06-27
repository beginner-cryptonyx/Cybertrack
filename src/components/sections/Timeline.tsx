import Icon, { type IconName } from "../common/Icon";
import ResponsiveView from "../meta/ResponsiveView";

interface WhyItem {
  icon: IconName;
  title: string;
  description?: string;
}

function WhyTimelineDesktop({
  title,
  items,
}: {
  title: string;
  items: WhyItem[];
}) {
  return (
    <div className={`px-6 max-w-4xl mx-auto transition-all duration-600`}>
      <h2 className=" font-bold text-text text-center mb-16 text-2xl ">
        {title}
      </h2>

      <div className="relative">
        {/* Center vertical line */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 -top-12 bottom-8 w-px border-l-2 border-dashed border-border`}
        />

        {items.map((item, i) => {
          const isLeft = i % 2 === 0;

          return (
            <div
              key={item.title}
              className={`relative transition-all duration-600 flex items-center mb-16`}
            >
              {/* Left side */}
              <div className={`w-1/2 pr-12 ${isLeft ? "text-right" : ""}`}>
                {isLeft && (
                  <div className="mt-1">
                    <h3 className={`text-xl font-semibold text-primary mb-2`}>
                      {item.title}
                    </h3>
                    <p className="text-primary/60 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                )}
              </div>

              {/* Center icon */}
              <div className="absolute left-1/2 -translate-x-1/2 w-13 h-13 rounded-full bg-text border border-border flex items-center justify-center z-10 shadow-sm">
                <Icon className="w-7 h-7 text-primary" name={item.icon} />
              </div>

              {/* Right side */}
              <div className="w-1/2 pl-12">
                {!isLeft && (
                  <>
                    <h3 className={`text-xl font-semibold mb-2 text-primary`}>
                      {item.title}
                    </h3>
                    <p className="text-primary/60 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

 function WhyTimelineMobile({
  title,
  items,
}: {
  title: string;
  items: WhyItem[];
}) {
  return (
    <div className=" px-6 max-w-4xl mx-auto">
      <h2 className=" font-bold text-text text-center mb-8 text-xl ">
        {title}
      </h2>

      <div className="relative">
        {/* Center vertical line */}
        <div
          className={`absolute left-1/16 -translate-x-1/2 -top-10 bottom-8 w-px border-l-2 border-dashed border-border`}
        />

        {items.map((item) => {
          return (
            <div
              key={item.title}
              className={`relative flex items-center mb-16 transition-all duration-700 `}
            >
              <div className="absolute left-1/16 -translate-x-1/2 w-13 h-13 rounded-full bg-text border border-border flex items-center justify-center z-10 shadow-sm">
                <Icon className="w-7 h-7 text-primary" name={item.icon} />
              </div>
              <div className="w-10/12 ml-15">
                <>
                  <h3 className={`text-xl font-semibold mb-2 text-primary`}>
                    {item.title}
                  </h3>
                  <p className="text-primary/60 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface TimelineProps {
  title: string;
  items: WhyItem[];
}
export default function Timeline(props: TimelineProps) {
  return (
    <ResponsiveView
      desktop={<WhyTimelineDesktop {...props}></WhyTimelineDesktop>}
      mobile={<WhyTimelineMobile {...props}></WhyTimelineMobile>}
    ></ResponsiveView>
  );
}
