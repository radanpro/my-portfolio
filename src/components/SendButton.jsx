import { useRef } from "react";
import { gsap } from "gsap";

export default function SendButton({ type = "button", className }) {
  const iconRef = useRef(null);

  const handleClick = () => {
    const icon = iconRef.current;
    const tl = gsap.timeline();
    tl.to(icon, { x: -8, y: 8, duration: 0.4, ease: "power1.out" })
      .to(icon, { x: "50vw", y: "-50vh", duration: 0.4, ease: "power1.in" })
      .set(icon, { x: "-50vw", y: "50vh" })
      .to(icon, { x: 0, y: 0, duration: 0.3, ease: "power1.out" });
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      className={`${className} send relative flex items-center text-gray-800 bg-transparent  justify-center border-none font-medium cursor-pointer rounded-full transition-transform duration-400 shadow-[9px_9px_16px_#a3b1c6,-9px_-9px_16px_rgba(255,255,255,0.6)] hover:[&_.icon_svg]:translate-x-[-5px] hover:[&_.icon_svg]:translate-y-[5px]`}
    >
      <span className="text h-[4.5rem] py-4 px-6">Send</span>
      <span
        className="
                    icon flex justify-center items-center 
                    rounded-full w-[4.5rem] h-[4.5rem] p-4
                    shadow-[9px_9px_16px_#a3b1c6,-9px_-9px_16px_rgba(255,255,255,0.6)]
                "
      >
        <svg
          ref={iconRef}
          viewBox="0 0 512.005 512.005"
          fill="currentColor"
          className="icon_svg w-8 h-8 transition-transform duration-400"
        >
          <path d="M511.658 51.675c2.496-11.619-8.895-21.416-20.007-17.176l-482 184a15 15 0 00-.054 28.006L145 298.8v164.713a15 15 0 0028.396 6.75l56.001-111.128 136.664 101.423c8.313 6.17 20.262 2.246 23.287-7.669C516.947 34.532 511.431 52.726 511.658 51.675zm-118.981 52.718L157.874 271.612 56.846 232.594zM175 296.245l204.668-145.757c-176.114 185.79-166.916 176.011-167.684 177.045-1.141 1.535 1.985-4.448-36.984 72.882zm191.858 127.546l-120.296-89.276 217.511-229.462z" />
        </svg>
      </span>
    </button>
  );
}
