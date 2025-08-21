
import vlogs from '../../data/vlogs.json'
export const metadata = { title: 'Vlogs — Beyond Boarding' }
export default function Vlogs(){
  return (
    <div className="py-8">
      <h1 className="font-serif text-3xl mb-6">Vlogs</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {vlogs.map(v => (
          <a key={v.slug} href={`/vlogs/${v.slug}`} className="card block overflow-hidden">
            <div className="aspect-video bg-sand flex items-center justify-center text-sm">Play</div>
            <div className="p-4">
              <h3 className="font-serif text-lg">{v.title}</h3>
              <p className="text-xs opacity-70">{new Date(v.date).toLocaleDateString()}</p>
              <p className="mt-2 text-sm opacity-90">{v.summary}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
