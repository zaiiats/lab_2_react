export const Education = () => {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white border-b-2 border-blue-100 dark:border-slate-700 pb-2 mb-6">
        Освіта та Курси
      </h2>
      <ul className="flex flex-wrap gap-2 mb-6">
        {["React (84 год.)", "JavaScript (68.5 год.)", "Node.js & Express (42 год.)", "TypeScript (22.5 год.)", "MySQL (22 год.)", "HTML & CSS (18 год.)", "Git & Github (17 год.)"].map((course, index) => (
          <li key={index} className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 px-4 py-1.5 rounded-full text-sm font-medium border border-slate-200 dark:border-slate-600 shadow-sm transition hover:shadow-md">
            {course}
          </li>
        ))}
      </ul>
      <p className="text-slate-500 dark:text-slate-400 italic text-sm bg-slate-50 dark:bg-slate-800/50 inline-block px-4 py-2 rounded-lg border border-slate-100 dark:border-slate-700">
        Всього: 11 курсів, 7 проєктів, 2+ роки розробки.
      </p>
    </section>
  );
};