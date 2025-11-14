import HeroSlideshow from './components/HeroSlideshow';
import PreviewCarousel from './components/PreviewCarousel';

export default function Home() {
  return (
    <>
      {/* Hero Section with Slideshow */}
      <HeroSlideshow />

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-extrabold text-black mb-4">
            Καλώς ήρθατε / Welcome
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            Καλώς ήρθατε στο Σωματείο Φίλων Μουσείου Γλυπτικής Ν. Περαντινός
          </p>
          <p className="text-lg text-gray-600 mt-2">
            Welcome to the Friends of N. Perantinos Sculpture Museum Association
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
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

      {/* Preview Carousel Section */}
      <PreviewCarousel />
    </>
  );
}
