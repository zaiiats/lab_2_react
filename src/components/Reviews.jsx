import { Suspense, use } from 'react';

const fetchReviews = fetch(`https://jsonplaceholder.typicode.com/posts/12/comments`)
  .then(res => res.json());

const ReviewsContent = () => {
  const reviews = use(fetchReviews);

  return (
    <div className="flex flex-col gap-4">
      {reviews.map((review) => (
        <div key={review.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm transition hover:shadow-md">
          <h4 className="font-bold text-slate-900 dark:text-white mb-1">{review.name}</h4>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-3">{review.email}</p>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{review.body}</p>
        </div>
      ))}
    </div>
  );
};

export default function Reviews() {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white border-b-2 border-slate-200 dark:border-slate-700 pb-2 mb-6">
        Відгуки попередніх роботодавців
      </h2>
      <Suspense fallback={<p className="text-slate-600 dark:text-slate-400">Завантаження...</p>}>
        <ReviewsContent />
      </Suspense>
    </section>
  );
}