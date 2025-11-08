"use client";
import { useState } from "react";

export default function Home() {
  const [tab, setTab] = useState("Home");
  const isHome = tab === "Home";
  const isProfile = tab === "Profile";
  const isContacts = tab === "Contacts";

  const currentStep = 1;

  return (
    <main className="max-w-[1200px] h-[100dvh] align-middle mx-auto overflow-hidden relative">
      {/* nav */}
      <div className="absolute p-1 rounded-full left-1/2 bottom-0 md:bottom-5 transform -translate-x-1/2 bg-sky-500/20 backdrop-blur-md">
        <ul className="flex space-x-3 pointer">
          <li
            className="rounded-full py-2 pl-4 transition-all duration-200 cursor-pointer text-sky-900/50 dark:text-sky-300/50"
            style={
              isContacts
                ? {
                    backgroundColor: "#f0fdfa",
                    padding: "0.5rem 1rem",
                    color: "black",
                  }
                : {}
            }
            onClick={() => setTab("Contacts")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
              />
            </svg>
          </li>
          <li
            className="rounded-full py-2 px-1 transition-all duration-200 cursor-pointer text-sky-900/50 dark:text-sky-300/50"
            style={{
              ...(isHome
                ? {
                    backgroundColor: "#f0fdfa",
                    padding: "0.5rem 1rem",
                    color: "black",
                  }
                : {}),
              ...(isContacts ? { marginRight: "1.25rem" } : {}),
              ...(isProfile ? { marginLeft: "0.5rem" } : {}),
            }}
            onClick={() => setTab("Home")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
              />
            </svg>
          </li>
          <li
            className="rounded-full py-2 pr-4 transition-all duration-200 cursor-pointer text-sky-900/50 dark:text-sky-300/50"
            style={
              isProfile
                ? {
                    backgroundColor: "#f0fdfa",
                    padding: "0.5rem 1rem",
                    color: "black",
                  }
                : {}
            }
            onClick={() => setTab("Profile")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
          </li>
        </ul>
      </div>

      {/* content */}
      <div className="container w-full h-[93%] flex items-center justify-center">
        {isHome && currentStep === 1 && (
          <div className="p-4 flex flex-col items-center justify-center w-full md:w-1/2">
            <h2 className="text-3xl font-500 mb-16">Who will we ping?</h2>
            <div className="grid grid-cols-3 gap-y-6 gap-x-8 mb-12">
              {/* Selected */}
              <div className="flex flex-col items-center gap-1 relative">
                <span className="rounded-full bg-orange-500/25 font-medium w-18 h-18 flex items-center justify-center text-4xl">
                  🔥
                </span>
                <span className="absolute bottom-2 transform rotate-6 bg-white px-3 py-1 rounded-xl text-black shadow-xl">
                  Parents
                </span>
              </div>
              {/* Default */}
              <div className="flex flex-col items-center gap-1">
                <span className="rounded-full bg-blue-500/25 font-medium w-18 h-18 flex items-center justify-center text-4xl">
                  🥶
                </span>
                <span className="opacity-80">Friends</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="rounded-full bg-gray-500/25 font-medium w-18 h-18 flex items-center justify-center text-4xl">
                  💀
                </span>
                <span className="opacity-80">Parents</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="rounded-full bg-violet-500/25 font-medium w-18 h-18 flex items-center justify-center text-4xl">
                  😈
                </span>
                <span className="opacity-80">Friends</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="rounded-full bg-orange-500/25 font-medium w-18 h-18 flex items-center justify-center text-4xl">
                  🔥
                </span>
                <span className="opacity-80">Parents</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="rounded-full bg-blue-500/25 font-medium w-18 h-18 flex items-center justify-center text-4xl">
                  🥶
                </span>
                <span className="opacity-80">Friends</span>
              </div>
            </div>
            <button className="bg-sky-500 text-white px-6 py-2 rounded-full hover:bg-sky-400 transition duration-300">
              Next
            </button>
          </div>
        )}

        {isProfile && (
          <div className="p-4 flex flex-col items-center justify-center">
            This is the Profile tab content.
          </div>
        )}

        {isContacts && (
          <div className="p-4 flex flex-col items-center justify-center">
            This is the Contacts tab content.
          </div>
        )}
      </div>
    </main>
  );
}
