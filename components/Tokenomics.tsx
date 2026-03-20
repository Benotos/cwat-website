export default function Tokenomics() {
  return (
    <section className="py-32 text-center">
      <h2 className="text-4xl font-bold">Tokenomics</h2>

      <div className="mt-10 grid md:grid-cols-3 gap-6 px-6 max-w-4xl mx-auto">

        <div className="p-6 bg-white/5 rounded-xl">
          0% Tax
        </div>

        <div className="p-6 bg-white/5 rounded-xl">
          LP Burned
        </div>

        <div className="p-6 bg-white/5 rounded-xl">
          Community Owned
        </div>

      </div>
    </section>
  );
}