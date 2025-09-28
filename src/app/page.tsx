export default function ChannelV2() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Header */}
      <header className="relative">
        <img
          src="concert,jpg"
          alt="Channel Banner"
          className="w-full h-64 object-cover"
        />
        <div className="absolute bottom-4 left-6 flex items-center space-x-4">
          <img
            src="img.jpg"
            alt="Channel Logo"
            className="w-20 h-20 rounded-full border-4 border-red-500 shadow-lg"
          />
          <div>
            <h1 className="text-2xl font-bold">Music Vibes Channel</h1>
            <p className="text-sm text-gray-300">250k Subscribers • 500 Videos</p>
            <button className="mt-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg shadow-md transition">
              🔔 Subscribe
            </button>
          </div>
        </div>
      </header>

      {/* Featured Video */}
      <section className="px-6 py-10 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-red-500">🎥 Featured Video</h2>
        <div className="relative rounded-xl overflow-hidden shadow-lg">
          <img
            src="https://source.unsplash.com/1200x500/?music,studio"
            alt="Featured Video"
            className="w-full h-72 object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <button className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition">
              ▶ Play Now
            </button>
          </div>
        </div>
      </section>

      {/* Video Grid */}
      <main className="px-6 py-10 max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-red-500">Latest Uploads</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Live Concert 2025",
              img: "concert.jpg",
            },
            {
              title: "Behind The Scenes",
              img: "seen.jpg",
            },
            {
              title: "Top 10 Hits",
              img: "top.jpg",
            },
            {
              title: "Acoustic Session",
              img: "live.jpg",
            },
          ].map((video, i) => (
            <div
              key={i}
              className="relative bg-gray-900 rounded-xl overflow-hidden shadow-lg group"
            >
              <img
                src={video.img}
                alt={video.title}
                className="w-full h-44 object-cover group-hover:scale-110 transition duration-300"
              />
              {/* Overlay Play Button */}
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg shadow-md">
                  ▶ Play
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">{video.title}</h3>
                <p className="text-sm text-gray-400 mt-1">20k views • 1 week ago</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-gray-400 text-center py-6 mt-10">
        <p>© 2025 Music Vibes Channel. All Rights Reserved.</p>
        <div className="flex justify-center space-x-6 mt-3">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms</a>
          <a href="#" className="hover:text-white">Contact</a>
        </div>
      </footer>
    </div>
  );
}
