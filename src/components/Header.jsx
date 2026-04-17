export const Header = () => {
  return (
    <header className="text-center space-y-4 mb-10">
      <h1 className="text-4xl font-extrabold text-blue-600 dark:text-blue-400 tracking-tight">
        Oleksandr Zaiats
      </h1>
      <p className="text-lg text-slate-700 dark:text-slate-300 font-medium">
        Fullstack-розробник | Студент 3 курсу Кібербезпеки (Львівська Політехніка)
      </p>
      <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
        <a href="mailto:zaiatsoleksandry@gmail.com" className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-300 hover:underline transition">
          zaiatsoleksandry@gmail.com
        </a>
        <span className="text-slate-300 dark:text-slate-600">|</span>
        <a href="https://t.me/zaiiats" className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-300 hover:underline transition">
          Telegram: @zaiiats
        </a>
        <span className="text-slate-300 dark:text-slate-600">|</span>
        <a href="https://instagram.com/zaiiats" className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-300 hover:underline transition">
          Instagram: @zaiiats
        </a>
      </div>
    </header>
  );
};