import { useEffect, useState } from 'react'
import sampleImages from '../data/sampleImages'
import useLocalStorage from '../hooks/useLocalStorage'
import useSmoothScroll from '../hooks/useSmoothScroll'
import Navbar from '../components/Navbar'
import Loader from '../components/Loader'
import CustomCursor from '../components/CustomCursor'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import GallerySection from '../components/GallerySection'
import UploadGalleryPanel from '../components/UploadGalleryPanel'
import UploadProfilePanel from '../components/UploadProfilePanel'
import ShowcaseSection from '../components/ShowcaseSection'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'

const defaultProfileImage =
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80'

export default function Home() {
  useSmoothScroll()

  const [galleryImages, setGalleryImages] = useLocalStorage('lux-gallery-images', sampleImages)
  const [profileImage, setProfileImage] = useLocalStorage('lux-profile-image', defaultProfileImage)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1700)
    return () => clearTimeout(timer)
  }, [])

  const addImagesToGallery = (newImages) => {
    setGalleryImages((prev) => [...newImages, ...prev])
  }

  return (
    <main className="relative">
      <Loader isVisible={loading} />
      <CustomCursor />
      {!loading && (
        <>
          <Navbar />
          <HeroSection />
          <AboutSection profileImage={profileImage} />
          <GallerySection images={galleryImages} />
          <UploadGalleryPanel onSave={addImagesToGallery} />
          <UploadProfilePanel profileImage={profileImage} onChange={setProfileImage} />
          <ShowcaseSection />
          <ContactSection />
          <Footer />
        </>
      )}
    </main>
  )
}
