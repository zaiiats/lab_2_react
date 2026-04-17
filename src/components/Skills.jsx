export const Skills = () => {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white border-b-2 border-blue-100 dark:border-slate-700 pb-2 mb-6">
        Скіли
      </h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <li className="bg-slate-50 dark:bg-slate-800 p-5 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition">
          <strong className="block text-blue-700 dark:text-blue-400 mb-2">Frontend:</strong> 
          <span className="text-sm text-slate-600 dark:text-slate-300">HTML, CSS, Sass/SCSS, Tailwind, JavaScript, TypeScript, React, React Native, Expo, Redux Toolkit, React Query, Styled Components, i18next.</span>
        </li>
        <li className="bg-slate-50 dark:bg-slate-800 p-5 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition">
          <strong className="block text-blue-700 dark:text-blue-400 mb-2">Backend:</strong> 
          <span className="text-sm text-slate-600 dark:text-slate-300">Node.js, Express, Next.js, REST API, Auth (JWT, Sessions), Socket.IO, Zod.</span>
        </li>
        <li className="bg-slate-50 dark:bg-slate-800 p-5 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition">
          <strong className="block text-blue-700 dark:text-blue-400 mb-2">Бази даних:</strong> 
          <span className="text-sm text-slate-600 dark:text-slate-300">MongoDB, PostgreSQL, MySQL, Redis, Prisma, Supabase.</span>
        </li>
        <li className="bg-slate-50 dark:bg-slate-800 p-5 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition">
          <strong className="block text-blue-700 dark:text-blue-400 mb-2">DevOps & Інструменти:</strong> 
          <span className="text-sm text-slate-600 dark:text-slate-300">Docker, AWS (basics), CI/CD, Nginx, Linux/CLI, Git & GitHub, Vite, Web security.</span>
        </li>
      </ul>
    </section>
  );
};