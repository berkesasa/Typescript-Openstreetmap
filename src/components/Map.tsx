import type { Place } from '../api/Place'
import 'leaflet/dist/leaflet.css'
import { Map as LeafletMap, Icon } from 'leaflet'
import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import { useEffect, useRef } from 'react'

interface MapProps {
  place: Place | null
}

const customIcon = new Icon({
  iconUrl: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='black' width='48px' height='48px'%3E%3Cpath d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z'/%3E%3C/svg%3E",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
})

export default function Map({ place }: MapProps) {

  const mapRef = useRef<LeafletMap | null>(null)
  useEffect(() => {
    if (mapRef.current && place) {
      mapRef.current.flyTo([place.latitude, place.longitude])
    }
  }, [place])


  return (
    <MapContainer
      ref={mapRef}
      center={[40.7, -74]}
      zoom={12}
      scrollWheelZoom
      className='h-full w-full z-0'
    >
      <TileLayer
        url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {place && <Marker position={[place.latitude, place.longitude]} icon={customIcon} />}
    </MapContainer>
  )
}
