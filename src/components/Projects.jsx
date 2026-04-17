export const Projects = () => {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white border-b-2 border-blue-100 dark:border-slate-700 pb-2 mb-6">
        Проєкти
      </h2>

      <div className="mb-6 bg-slate-50 dark:bg-slate-800 p-5 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-md text-sm">Fullstack</span>
        </h3>
        <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 ml-2">
          <li><strong className="text-slate-800 dark:text-white font-medium">Behind The Walls</strong> — Онлайн-мультиплеєрна гра у постапокаліптичному стилі.</li>
          <li><strong className="text-slate-800 dark:text-white font-medium">Trusty</strong> — Онлайн платформа для страхової компанії.</li>
        </ul>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800 p-5 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <span className="bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 px-3 py-1 rounded-md text-sm">Frontend</span>
        </h3>
        <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 ml-2">
          <li><strong className="text-slate-800 dark:text-white font-medium">Profix</strong> — Платформа для компанії з продажу комплектуючих для будівництва.</li>
          <li><strong className="text-slate-800 dark:text-white font-medium">Мука</strong> — Онлайн-адаптація мукачівської настільної гри.</li>
          <li><strong className="text-slate-800 dark:text-white font-medium">NULP розклад</strong> — Інструмент для перегляду розкладу групи.</li>
          <li><strong className="text-slate-800 dark:text-white font-medium">Per6</strong> — Головний вебсайт компанії розробки.</li>
          <li><strong className="text-slate-800 dark:text-white font-medium">Флора та Фауна</strong> — Вебсайт про природу Закарпаття.</li>
        </ul>
      </div>
    </section>
  );
};