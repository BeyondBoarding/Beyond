
import vlogs from '../../../data/vlogs.json'
export async function generateMetadata({ params }){
  const vlog = vlogs.find(v => v.slug === params.slug)
  return { title: vlog ? `${vlog.title} — Vlog` : 'Vlog — Beyond Boarding' }
}
export default function VlogDetail({ params }){
  const vlog = vlogs.find(v => v.slug === params.slug)
  if(!vlog) return <div className="py-10">Vlog not found.</div>
  return (
    <div className="py-8">
      <h1 className="font-serif text-3xl mb-2">{vlog.title}</h1>
      <p className="text-xs opacity-70 mb-4">{new Date(vlog.date).toLocaleDateString()}</p>
      <div className="card overflow-hidden">
        <video className="w-full aspect-video object-cover" src={vlog.videoMp4 || vlog.videoMov} controls playsInline />
      </div>
      {vlog.summary && <p className="mt-4 text-sm opacity-90 max-w-2xl">{vlog.summary}</p>}
      <a href="/vlogs" className="btn mt-6 inline-block">← Back to Vlogs</a>
    </div>
  )
}
