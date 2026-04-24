interface TrustSectionProps {
  reviewCount: string;
  averageRating: string;
  trustBadges: string[];
}

export const TrustSection = ({
  reviewCount,
  averageRating,
  trustBadges,
}: TrustSectionProps) => {
  return (
    <section className="bg-white px-5 py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h2 className="mb-3 text-3xl font-black text-slate-900">
            Trusted by 500+ Homeowners Across Henrico & Chesterfield
          </h2>
          <p className="text-lg text-slate-600">
            Don't take our word for it. Our Richmond neighbors already have.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {/* Rating Card */}
          <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-900 p-8 text-white">
            <span className="text-5xl font-black text-nucleus-primary">
              {averageRating}
            </span>
            <span className="mt-2 text-sm font-medium uppercase tracking-wider text-slate-300">
              Average Rating
            </span>
          </div>

          {/* Review Count Card */}
          <div className="flex flex-col items-center justify-center rounded-2xl bg-nucleus-primary p-8 text-white">
            <span className="text-5xl font-black">{reviewCount}</span>
            <span className="mt-2 text-sm font-medium uppercase tracking-wider opacity-90">
              Reviews
            </span>
          </div>

          {/* Trust Badge Card */}
          <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-slate-200 p-8">
            <span className="text-center text-lg font-bold text-slate-900">
              {trustBadges[0] || 'Top Rated Local Pro'}
            </span>
            <span className="mt-2 text-sm text-slate-500">
              Certified Dealer
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};