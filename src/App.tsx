import type { Place } from './api/Place'
import { useState } from 'react'
import LocationSearch from './components/LocationSearch'
import Map from './components/Map'

function App() {
    const [place, setPlace] = useState<Place | null>(null);

    return (
        <div className="h-screen w-screen grid grid-cols-1 grid-rows-[350px_1fr] md:grid-rows-1 md:grid-cols-12 bg-background text-foreground overflow-hidden">
            <div className="col-span-1 md:col-span-3 h-full overflow-hidden">
                <LocationSearch onPlaceClick={(p) => setPlace(p)} />
            </div>
            <div className="col-span-1 md:col-span-9 h-full relative">
                <Map place={place} />
            </div>
        </div>
    )
}

export default App
