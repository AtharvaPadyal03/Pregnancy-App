const StackScroll = () => {
  return (
    <div className="relative py-40">
      
      {/* Panel 1 */}
      <section className="sticky top-24 z-10">
        <div className="mx-auto w-4/5 h-[420px] bg-pink-200 rounded-3xl shadow-xl p-10">
          <span className="inline-block px-4 py-1 bg-white rounded-full text-sm mb-4">
            Easy Integration
          </span>
          <h2 className="text-4xl font-bold">
            Integrate in Minutes
          </h2>
        </div>
      </section>

      {/* Spacer */}
      <div className="h-40" />

      {/* Panel 2 */}
      <section className="sticky top-32 z-20">
        <div className="mx-auto w-4/5 h-[420px] bg-blue-200 rounded-3xl shadow-xl p-10">
          <span className="inline-block px-4 py-1 bg-white rounded-full text-sm mb-4">
            Fast Deployment
          </span>
          <h2 className="text-4xl font-bold">
            Install in Just a Few Lines of Code
          </h2>
        </div>
      </section>

      <div className="h-40" />

      {/* Panel 3 */}
      <section className="sticky top-40 z-30">
        <div className="mx-auto w-4/5 h-[420px] bg-purple-200 rounded-3xl shadow-xl p-10">
          Panel 3 Content
        </div>
      </section>

      <div className="h-40" />

      {/* Panel 4 */}
      <section className="sticky top-48 z-40">
        <div className="mx-auto w-4/5 h-[420px] bg-green-200 rounded-3xl shadow-xl p-10">
          Panel 4 Content
        </div>
      </section>

    </div>
  );
};

export default StackScroll;
