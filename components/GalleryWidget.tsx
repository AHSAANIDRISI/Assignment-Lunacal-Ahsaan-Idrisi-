'use client'

import { useState, useRef } from 'react'

interface ImageItem {
  id: string
  src: string
  alt: string
  isUploaded: boolean
}

export default function GalleryWidget() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [images, setImages] = useState<ImageItem[]>([
    {
      id: '1',
      src: '',
      alt: 'Architecture Building 1',
      isUploaded: false,
    },
    {
      id: '2',
      src: '',
      alt: 'Architecture Building 2',
      isUploaded: false,
    },
    {
      id: '3',
      src: '',
      alt: 'Architecture Building 3',
      isUploaded: false,
    },
  ])

  const handleAddImage = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const newImage: ImageItem = {
          id: Date.now().toString(),
          src: reader.result as string,
          alt: file.name,
          isUploaded: true,
        }
        // Find first empty slot or add to end
        const emptyIndex = images.findIndex(img => !img.isUploaded)
        if (emptyIndex >= 0) {
          const updatedImages = [...images]
          updatedImages[emptyIndex] = newImage
          setImages(updatedImages)
        } else {
          setImages([...images, newImage])
        }
      }
      reader.readAsDataURL(file)
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const [currentIndex, setCurrentIndex] = useState(0)
  const imagesPerPage = 3

  const totalPages = Math.ceil(images.length / imagesPerPage)
  const displayedImages = images.slice(
    currentIndex,
    currentIndex + imagesPerPage
  )

  const goToPrevious = () => {
    setCurrentIndex(Math.max(0, currentIndex - imagesPerPage))
  }

  const goToNext = () => {
    setCurrentIndex(
      Math.min((totalPages - 1) * imagesPerPage, currentIndex + imagesPerPage)
    )
  }

  return (
    <div className="bg-dark-card rounded-lg shadow-soft p-6">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          {/* Help Icon */}
          <button className="w-8 h-8 rounded-full bg-dark-accent shadow-soft flex items-center justify-center text-text-gray hover:text-text-light hover:shadow-neumorphic transition-all">
            <span className="text-sm font-semibold">?</span>
          </button>

          {/* Gallery Title with Black Box */}
          <div className="bg-black rounded-lg px-4 py-2">
            <h2 className="text-text-light font-semibold text-sm">Gallery</h2>
          </div>
        </div>

        {/* Right side: Navigation Arrows and Add Image Button */}
        <div className="flex items-center gap-2">
          {/* Add Image Button */}
          <button
            onClick={handleAddImage}
            className="px-4 py-2 bg-dark-accent rounded-lg shadow-soft text-text-light font-medium text-sm hover:shadow-neumorphic transition-all"
          >
            + ADD IMAGE
          </button>
          
          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            disabled={currentIndex === 0}
            className="w-9 h-9 rounded-full bg-dark-accent shadow-soft flex items-center justify-center text-text-light hover:shadow-neumorphic disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M8 2L4 6l4 4" />
            </svg>
          </button>
          <button
            onClick={goToNext}
            disabled={currentIndex + imagesPerPage >= images.length}
            className="w-9 h-9 rounded-full bg-dark-accent shadow-soft flex items-center justify-center text-text-light hover:shadow-neumorphic disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 2l4 4-4 4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Gallery Content */}
      <div className="flex items-start gap-4">
        {/* Grid Icon */}
        <div className="text-text-gray mt-2 flex-shrink-0">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" className="opacity-70">
            <path d="M0 0h6v6H0V0zm7 0h6v6H7V0zm7 0h6v6h-6V0zM0 7h6v6H0V7zm7 0h6v6H7V7zm7 0h6v6h-6V7zM0 14h6v6H0v-6zm7 0h6v6H7v-6zm7 0h6v6h-6v-6z" />
          </svg>
        </div>

        {/* Images Grid */}
        <div className="flex-1 flex gap-4">
          {displayedImages.map((image) => (
            <div
              key={image.id}
              className="flex-1 group cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105"
            >
              <div className="relative rounded-lg overflow-hidden bg-dark-accent shadow-soft h-full">
                {image.isUploaded && image.src ? (
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full aspect-[3/2] object-cover"
                  />
                ) : (
                  <div className="aspect-[3/2] w-full bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-gray-700/50 to-gray-900" />
                    <svg
                      viewBox="0 0 300 200"
                      className="absolute inset-0 w-full h-full"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M 50 200 L 50 50 Q 50 40 60 40 L 80 40 Q 90 40 90 50 L 90 200 Z"
                        fill="#404040"
                      />
                      <path
                        d="M 60 200 L 60 60 L 80 60 L 80 200 Z"
                        fill="#606060"
                      />
                      <path
                        d="M 70 200 L 70 90 L 75 90 L 75 200 Z"
                        fill="#505050"
                      />
                      <path
                        d="M 210 200 L 210 50 Q 210 40 220 40 L 240 40 Q 250 40 250 50 L 250 200 Z"
                        fill="#404040"
                      />
                      <path
                        d="M 220 200 L 220 60 L 240 60 L 240 200 Z"
                        fill="#606060"
                      />
                      <path
                        d="M 230 200 L 230 90 L 235 90 L 235 200 Z"
                        fill="#505050"
                      />
                      <path
                        d="M 90 50 Q 100 45 110 50 L 190 50 Q 200 45 210 50"
                        fill="none"
                        stroke="#606060"
                        strokeWidth="8"
                      />
                      <path
                        d="M 100 45 Q 110 40 120 45 L 180 45 Q 190 40 200 45"
                        fill="none"
                        stroke="#505050"
                        strokeWidth="6"
                      />
                    </svg>
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                
                {/* Hover Shadow */}
                <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 group-hover:shadow-2xl transition-all duration-300" />
              </div>
            </div>
          ))}

          {/* Fill remaining slots if less than 3 images */}
          {displayedImages.length < 3 &&
            Array.from({ length: 3 - displayedImages.length }).map((_, i) => (
              <div
                key={`empty-${i}`}
                className="flex-1 aspect-[3/2] bg-dark-accent rounded-lg shadow-soft"
              />
            ))}
        </div>
      </div>
    </div>
  )
}
