import React, { useState } from "react";

export const Footer = () => {
  const [sysInfo] = useState(() => {
    const currentAgent = navigator.userAgent;
    const currentPlatform = navigator.platform;

    localStorage.setItem("userAgent", currentAgent);
    localStorage.setItem("platform", currentPlatform);

    return {
      userAgent: currentAgent,
      platform: currentPlatform,
    };
  });

  return (
    <footer className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-700 text-center text-slate-500 dark:text-slate-400 text-sm pb-6">
      <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-3 text-base">
        Системна інформація (з LocalStorage):
      </h4>
      <p className="mb-1">
        <strong className="text-slate-600 dark:text-slate-300">
          Платформа/ОС:
        </strong>{" "}
        {sysInfo.platform}
      </p>
      <p className="mb-6">
        <strong className="text-slate-600 dark:text-slate-300">Браузер:</strong>{" "}
        {sysInfo.userAgent}
      </p>
      <p>2024 © Олександр Zaiats. Створено з Tailwind CSS.</p>
    </footer>
  );
};
