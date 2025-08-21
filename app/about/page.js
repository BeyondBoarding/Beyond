
export const metadata = { title: 'About — Beyond Boarding' }
export default function About(){
  return (
    <div className="py-8">
      <h1 className="font-serif text-3xl mb-4">About Beyond Boarding</h1>
      <p className="max-w-2xl">
        Founded by Ashley Jones, Beyond Boarding is built on a simple truth: travel expands imagination into reality.
        We design culture-forward, luxury-boutique journeys with space to breathe—so you return more connected, not more tired.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="card p-5">
          <h3 className="font-serif text-lg">Our aesthetic</h3>
          <p className="text-sm mt-2">Minimal chic in sandy nudes and espresso accents—clean, relaxed, and refined.</p>
        </div>
        <div className="card p-5">
          <h3 className="font-serif text-lg">Our promise</h3>
          <p className="text-sm mt-2">Effortless planning, thoughtful pacing, and experiences that linger long after you return home.</p>
        </div>
      </div>
    </div>
  )
}
