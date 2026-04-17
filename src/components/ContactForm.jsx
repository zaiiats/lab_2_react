import React, { useState, useEffect } from 'react';

const ContactForm = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl w-full max-w-md relative shadow-2xl">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">Зворотній зв'язок</h2>
        
        <button 
          onClick={() => setIsOpen(false)} 
          className="cursor-pointer absolute top-5 right-5 text-slate-400 hover:text-slate-700 dark:hover:text-white transition text-xl"
        >
          ✖
        </button>
        
        <form action="https://formspree.io/f/mdapejvb" method="POST" className="flex flex-col gap-4">
          <label className="flex flex-col text-sm font-semibold text-slate-700 dark:text-slate-300 gap-1">
            Ім'я:
            <input type="text" name="name" required className="p-2.5 border border-slate-300 dark:border-slate-600 rounded-lg bg-transparent dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition" />
          </label>
          
          <label className="flex flex-col text-sm font-semibold text-slate-700 dark:text-slate-300 gap-1">
            Email:
            <input type="email" name="email" required className="p-2.5 border border-slate-300 dark:border-slate-600 rounded-lg bg-transparent dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition" />
          </label>
          
          <label className="flex flex-col text-sm font-semibold text-slate-700 dark:text-slate-300 gap-1">
            Телефон:
            <input type="tel" name="phone" required className="p-2.5 border border-slate-300 dark:border-slate-600 rounded-lg bg-transparent dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition" />
          </label>
          
          <label className="flex flex-col text-sm font-semibold text-slate-700 dark:text-slate-300 gap-1">
            Повідомлення:
            <textarea name="message" rows="4" required className="p-2.5 border border-slate-300 dark:border-slate-600 rounded-lg bg-transparent dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition resize-none"></textarea>
          </label>
          
          <button type="submit" className="mt-4 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition shadow-md">
            Відправити
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;