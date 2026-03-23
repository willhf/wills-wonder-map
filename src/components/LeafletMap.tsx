import { useEffect, useRef, useState } from 'react'

import 'leaflet/dist/leaflet.css'
import type {
  LayerGroup,
  Map as LeafletMapInstance,
  Marker,
} from 'leaflet'

import type { CollectionDefinition, Wonder } from '../data/wonders'

type LeafletMapProps = {
  activeCollection: CollectionDefinition
  wonders: Wonder[]
  activeWonderId?: string
  onSelectWonder: (wonderId: string) => void
}

function createMarkerHtml(isActive: boolean) {
  const stateClass = isActive
    ? 'wonder-map-marker wonder-map-marker-active'
    : 'wonder-map-marker'

  return `<div class="${stateClass}"></div>`
}

export default function LeafletMap({
  activeCollection,
  wonders,
  activeWonderId,
  onSelectWonder,
}: LeafletMapProps) {
  const [isMapReady, setIsMapReady] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<LeafletMapInstance | null>(null)
  const markersLayerRef = useRef<LayerGroup | null>(null)
  const markersRef = useRef<Map<string, Marker>>(new Map())

  useEffect(() => {
    let cancelled = false

    async function setupMap() {
      const L = await import('leaflet')

      if (cancelled || !containerRef.current || mapRef.current) {
        return
      }

      const map = L.map(containerRef.current, {
        zoomControl: false,
        scrollWheelZoom: true,
      })

      map.attributionControl.setPrefix(false)

      L.control
        .zoom({
          position: 'bottomright',
        })
        .addTo(map)

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18,
      }).addTo(map)

      markersLayerRef.current = L.layerGroup().addTo(map)
      mapRef.current = map
      setIsMapReady(true)

      const resizeObserver = new ResizeObserver(() => {
        map.invalidateSize()
      })

      resizeObserver.observe(containerRef.current)
      window.setTimeout(() => map.invalidateSize(), 0)

      return () => {
        resizeObserver.disconnect()
      }
    }

    const teardownPromise = setupMap()

    return () => {
      cancelled = true
      setIsMapReady(false)

      void teardownPromise?.then((teardown) => teardown?.())

      markersRef.current.clear()
      markersLayerRef.current?.clearLayers()
      markersLayerRef.current = null

      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [])

  useEffect(() => {
    let cancelled = false

    async function syncMarkers() {
      const map = mapRef.current
      const layer = markersLayerRef.current

      if (!isMapReady || !map || !layer) {
        return
      }

      const L = await import('leaflet')

      if (cancelled) {
        return
      }

      markersRef.current.clear()
      layer.clearLayers()

      wonders.forEach((wonder) => {
        const isActive = wonder.id === activeWonderId
        const marker = L.marker([wonder.lat, wonder.lng], {
          icon: L.divIcon({
            className: 'wonder-map-marker-shell',
            html: createMarkerHtml(isActive),
            iconSize: [24, 24],
            iconAnchor: [12, 12],
          }),
          keyboard: true,
          title: wonder.name,
        })

        marker.on('click', () => onSelectWonder(wonder.id))

        marker.bindPopup(
          `<div class="wonder-popup">
            <strong>${wonder.name}</strong>
            <p>${wonder.location ?? ''}</p>
          </div>`,
          {
            closeButton: false,
            offset: [0, -12],
          },
        )

        marker.addTo(layer)
        markersRef.current.set(wonder.id, marker)
      })

      const activeMarker = activeWonderId
        ? markersRef.current.get(activeWonderId)
        : null

      if (activeMarker) {
        const latLng = activeMarker.getLatLng()
        activeMarker.openPopup()
        map.flyTo(latLng, Math.max(map.getZoom(), 7), {
          animate: true,
          duration: 0.75,
        })
      }
    }

    void syncMarkers()

    return () => {
      cancelled = true
    }
  }, [activeWonderId, isMapReady, onSelectWonder, wonders])

  useEffect(() => {
    const map = mapRef.current

    if (!isMapReady || !map || !wonders.length) {
      return
    }

    const bounds = wonders.map((wonder) => [wonder.lat, wonder.lng]) as [
      number,
      number,
    ][]

    map.fitBounds(bounds, {
      padding: [36, 36],
      maxZoom: 8,
    })
  }, [activeCollection.id, isMapReady])

  return (
    <div className="relative h-full min-h-[360px] w-full overflow-hidden rounded-[18px] border border-black/10 bg-[linear-gradient(180deg,rgba(220,231,227,0.96)_0%,rgba(244,237,226,0.9)_100%)] lg:min-h-0">
      <div
        ref={containerRef}
        className="h-full min-h-[360px] w-full lg:min-h-0"
      />
    </div>
  )
}
