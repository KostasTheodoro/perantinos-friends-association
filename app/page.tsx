export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold text-black mb-4">
          Σωματείου Φίλων Μουσείου Γλυπτικής Ν. Περαντινός
        </h1>
        <h2 className="text-3xl font-bold text-gray-700 mb-8">
          Friends of N. Perantinos Sculpture Museum Association
        </h2>

        <div className="bg-white p-10 rounded-xl shadow-lg border-2 border-gray-300">
          <p className="text-2xl font-semibold text-gray-900 mb-3">
            Καλώς ήρθατε στο Σωματείο Φίλων Μουσείου Γλυπτικής Ν. Περαντινός
          </p>
          <p className="text-lg text-gray-600 mb-8">
            Welcome to the Friends of N. Perantinos Sculpture Museum Association
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-sepia text-white px-10 py-4 rounded-lg border-2 border-sepia hover:bg-white hover:text-sepia transition-all font-bold text-lg shadow-md">
              Εξερευνήστε / Explore
            </button>
            <button className="border-2 border-sepia text-sepia bg-white px-10 py-4 rounded-lg hover:bg-sepia hover:text-white transition-all font-bold text-lg shadow-md">
              Επικοινωνία / Contact Us
            </button>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8 text-left">
          <div className="bg-white p-8 rounded-xl border-2 border-gray-300 shadow-md hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-extrabold text-black mb-4">Τα Προγράμματα Μας</h3>
            <p className="text-gray-700 leading-relaxed">Ανακαλύψτε τα εκπαιδευτικά και πολιτιστικά προγράμματα του συλλόγου.</p>
          </div>

          <div className="bg-white p-8 rounded-xl border-2 border-gray-300 shadow-md hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-extrabold text-black mb-4">Φωτογραφίες</h3>
            <p className="text-gray-700 leading-relaxed">Περιηγηθείτε στη συλλογή των έργων τέχνης και των εκθεμάτων του μουσείου.</p>
          </div>

          <div className="bg-white p-8 rounded-xl border-2 border-gray-300 shadow-md hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-extrabold text-black mb-4">Ιστορικό Αρχείο</h3>
            <p className="text-gray-700 leading-relaxed">Εξερευνήστε την ιστορία και την κληρονομιά του γλύπτη Ν. Περαντινού.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
