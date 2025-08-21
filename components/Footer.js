
export default function Footer(){
  return (
    <footer className="mt-20 border-t border-black/10">
      <div className="container py-10 text-sm">
        <p className="font-serif">Travel is curiosity in motion — transforming imagination into lived experience.</p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <p>&copy; 2025 Beyond Boarding</p>
          <p className="opacity-70">Luxury boutique trips in soft nudes and sandy tones.</p>
          <div className="flex gap-6 justify-start md:justify-end">
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
