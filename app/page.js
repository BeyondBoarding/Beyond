
import trips from '../data/trips.json'

export default function Home(){
  const featured = trips[0]
  return (
    <div className="mt-6">

      {/* HERO */}
      <section className="relative rounded-xl overflow-hidden mb-10">
        <video
          className="w-full h-[360px] md:h-[520px] object-cover"
          src="/videos/hero.mov"
          autoPlay muted loop playsInline
          poster="https://images.pexels.com/photos/16181426/pexels-photo-16181426.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&dpr=1"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 flex items-end">
          <div className="p-6 md:p-10">
            <h1 className="font-serif text-3xl md:text-5xl text-white">Beyond Boarding</h1>
            <p className="mt-2 max-w-2xl text-white/90">
              Travel expands imagination into reality. We curate experiences of a lifetime — not just a momentary pause.
            </p>
            <a href="/trips" className="btn mt-4 inline-block bg-white/90 hover:bg-white text-black border-white">
              Explore Trips
            </a>
          </div>
        </div>
      </section>

      {/* FEATURED TRIP */}
      <section className="mb-12">
        <h2 className="font-serif text-2xl mb-4">Featured Trip</h2>
        <div className="card overflow-hidden">
          <img src={featured.image} alt={featured.name} className="w-full h-64 object-cover" />
          <div className="p-5">
            <div className="flex items-center gap-3">
              <h3 className="font-serif text-xl">{featured.name}</h3>
              {featured.inviteOnly && <span className="badge">Invite Only</span>}
            </div>
            <p className="text-sm opacity-80">{featured.location}</p>
            {!featured.inviteOnly && <p className="text-sm mt-2"><strong>From:</strong> ${featured.price.toLocaleString()}</p>}
            {featured.inviteOnly ? (
              <a className="btn mt-3 inline-block" href="mailto:hello@beyondboarding.co?subject=Request%20Invite%20—%20Cristiane%27s%20Birthday%20Trip">Request Invite</a>
            ) : (
              <a className="btn mt-3 inline-block" href={`/checkout?trip=${featured.slug}`}>Book Now</a>
            )}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="mb-12">
        <h2 className="font-serif text-2xl mb-4">Why travel with Beyond Boarding</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="card p-5">
            <h3 className="font-serif text-lg">Luxury boutique curation</h3>
            <p className="text-sm mt-2">Small groups, elevated stays, and handpicked experiences with a minimal chic aesthetic.</p>
          </div>
          <div className="card p-5">
            <h3 className="font-serif text-lg">Seamless from deposit to departure</h3>
            <p className="text-sm mt-2">Reserve with a 20% deposit. We handle the details; you collect the memories.</p>
          </div>
          <div className="card p-5">
            <h3 className="font-serif text-lg">Culture-forward & effortless</h3>
            <p className="text-sm mt-2">Vibrant itineraries with time to breathe—equal parts discovery and restoration.</p>
          </div>
        </div>
      </section>

      {/* TRIPS */}
      <section className="mb-12">
        <h2 className="font-serif text-2xl mb-4">Upcoming Trips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trips.slice(1).map(t => (
            <div key={t.slug} className="card overflow-hidden">
              <img src={t.image} alt={t.name} className="w-full h-56 object-cover" />
              <div className="p-5">
                <h3 className="font-serif text-xl">{t.name}</h3>
                <p className="text-sm opacity-80">{t.location}</p>
                <p className="text-sm mt-2"><strong>From:</strong> ${t.price.toLocaleString()}</p>
                {t.waitlist ? (
                  <span className="badge mt-3">Waitlist</span>
                ) : (
                  <a className="btn mt-3 inline-block" href={`/checkout?trip=${t.slug}`}>Book Now</a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VLOGS TEASER */}
      <section className="mb-12">
        <h2 className="font-serif text-2xl mb-4">Vlogs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <a href="/vlogs/jamaica-oct-2025" className="card overflow-hidden block">
            <img src="https://images.pexels.com/photos/16181426/pexels-photo-16181426.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=1" alt="Jamaica vlog" className="w-full h-40 object-cover"/>
            <div className="p-4">
              <h3 className="font-serif text-lg">Jamaica Escape — Sneak Peek</h3>
              <p className="text-xs opacity-70">Oceanfront mornings & catamaran sunsets.</p>
            </div>
          </a>
          <a href="/vlogs/miami-dec-2025" className="card overflow-hidden block">
            <img src="https://images.pexels.com/photos/32946039/pexels-photo-32946039.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=1" alt="Miami vlog" className="w-full h-40 object-cover"/>
            <div className="p-4">
              <h3 className="font-serif text-lg">Miami Weekender — Vlog</h3>
              <p className="text-xs opacity-70">Art deco glam & beach sunrise yoga.</p>
            </div>
          </a>
          <a href="/vlogs/south-africa-dec-2025" className="card overflow-hidden block">
            <img src="https://images.pexels.com/photos/4064211/pexels-photo-4064211.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=1" alt="South Africa vlog" className="w-full h-40 object-cover"/>
            <div className="p-4">
              <h3 className="font-serif text-lg">South Africa Journey — Highlights</h3>
              <p className="text-xs opacity-70">Safari magic & winelands.</p>
            </div>
          </a>
        </div>
        <a href="/vlogs" className="btn mt-4 inline-block">See all vlogs</a>
      </section>

      {/* SHOP TEASER */}
      <section className="mb-12">
        <h2 className="font-serif text-2xl mb-4">Travel Shop</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card overflow-hidden">
            <img src="https://images.pexels.com/photos/7368198/pexels-photo-7368198.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1000&dpr=1" alt="Carry-on" className="w-full h-48 object-cover"/>
            <div className="p-4">
              <h3 className="font-serif text-lg">Lightweight Carry-On</h3>
              <p className="text-sm opacity-90">Affordable, durable, and cabin-friendly.</p>
            </div>
          </div>
          <div className="card overflow-hidden">
            <img src="https://images.pexels.com/photos/6700144/pexels-photo-6700144.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1000&dpr=1" alt="Headphone adapter" className="w-full h-48 object-cover"/>
            <div className="p-4">
              <h3 className="font-serif text-lg">Universal Headphone Adapter</h3>
              <p className="text-sm opacity-90">Use your favorite headphones on any airline.</p>
            </div>
          </div>
        </div>
        <a href="/shop" className="btn mt-4 inline-block">Browse the shop</a>
      </section>

      {/* CTA */}
      <section className="rounded-xl border border-black/10 p-8 bg-beige/40 mb-20">
        <h2 className="font-serif text-2xl">Ready for your next chapter?</h2>
        <p className="mt-1 text-sm">Secure your spot with a 20% deposit. International packages include airfare.</p>
        <a href={featured.inviteOnly ? 'mailto:hello@beyondboarding.co?subject=Request%20Invite%20—%20Cristiane%27s%20Birthday%20Trip' : `/checkout?trip=${featured.slug}`} className="btn mt-4 inline-block">
          {featured.inviteOnly ? 'Request an Invite' : 'Reserve your place'}
        </a>
      </section>
    </div>
  )
}
