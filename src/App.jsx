import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import Reviews from "./components/Reviews";
import ContactForm from "./components/ContactForm";
import { Footer } from "./components/Footer";
import "./index.css";

const getInitialTheme = () => {
  const currentHour = new Date().getHours();
  return currentHour >= 7 && currentHour < 21 ? "light" : "dark";
};

const App = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.style.backgroundColor = "#0f172a";
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.style.backgroundColor = "#ffffff";
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300">
        <div className="max-w-4xl mx-auto p-6">
          <div className="flex justify-end mb-4">
            <button
              onClick={toggleTheme}
              className="px-4 py-2 bg-slate-100 text-slate-800 font-medium rounded-lg hover:bg-slate-200 transition dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 shadow-sm"
            >
              {theme === "light"
                ? "Увімкнути темну тему"
                : "Увімкнути світлу тему"}
            </button>
          </div>

          <Header />

          <main className="mt-10">
            <About />
            <Skills />
            <Projects />
            <Education />
            <Reviews />
          </main>

          <ContactForm />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default App;
