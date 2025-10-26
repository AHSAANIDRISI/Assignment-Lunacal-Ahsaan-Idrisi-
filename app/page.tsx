import TabsWidget from '@/components/TabsWidget'
import GalleryWidget from '@/components/GalleryWidget'

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-bg flex items-center justify-center">
      <div className="max-w-7xl w-full px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Half - Empty for now */}
          <div className="lg:block hidden">
            <div className="h-full flex items-center justify-center">
              <div className="text-text-gray text-sm opacity-50">
                Dashboard Space
              </div>
            </div>
          </div>

          {/* Right Half - Widgets */}
          <div className="space-y-6">
            {/* Tabs Widget */}
            <TabsWidget />

            {/* Gallery Widget */}
            <GalleryWidget />
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden space-y-6">
          <TabsWidget />
          <GalleryWidget />
        </div>
      </div>
    </main>
  )
}
