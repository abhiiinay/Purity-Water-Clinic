import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapView.css';
import { contact } from '../data/content';

// Brand-blue map pin, drawn as SVG (no image files to bundle).
const PIN = `
<svg width="40" height="52" viewBox="0 0 40 52" aria-hidden="true">
  <path d="M20 51s17-15.6 17-30A17 17 0 0 0 3 21c0 14.4 17 30 17 30z" fill="#0061B0"/>
  <circle cx="20" cy="21" r="6.5" fill="#fff"/>
</svg>`;

const WIDE = '(min-width: 1200px)';

/**
 * Map drawn directly in the page with Leaflet + OpenStreetMap, instead of a Google Maps
 * iframe. Because nothing is embedded from another site, it can't be mis-scaled inside
 * an iframe (the Google embed shrank to 1/2 or 1/3 of its box in phone previews).
 */
export default function MapView({ className }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    const { lat, lng } = contact.mapLocation;
    const zoom = 16;
    const touch = window.matchMedia('(pointer: coarse)').matches;

    const map = L.map(element, {
      center: [lat, lng],
      zoom,
      scrollWheelZoom: false, // page scrolling never gets trapped by the map
      dragging: !touch, // on phones one finger scrolls the page; use the +/- buttons to zoom
      tap: false,
    });
    map.attributionControl.setPrefix(false);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    L.marker([lat, lng], {
      icon: L.divIcon({ className: 'map-pin', html: PIN, iconSize: [40, 52], iconAnchor: [20, 50] }),
      keyboard: false,
      title: 'Purity Water Clinic',
    }).addTo(map);

    // The + / - buttons (and keyboard zoom) zoom around the clinic rather than the middle
    // of the map, so the pin never slides off-screen.
    const clinic = L.latLng(lat, lng);
    const zoomAroundClinic = (delta) => {
      const target = Math.max(map.getMinZoom(), Math.min(map.getMaxZoom(), map.getZoom() + delta));
      if (target !== map.getZoom()) map.setZoomAround(clinic, target);
      return map;
    };
    map.zoomIn = (delta = 1) => zoomAroundClinic(delta);
    map.zoomOut = (delta = 1) => zoomAroundClinic(-delta);

    // Keep the pin in view: centred on phones and tablets; on wide screens shifted right,
    // clear of the contact card that floats over the left of the map.
    const place = () => {
      map.invalidateSize({ animate: false });
      map.setView([lat, lng], map.getZoom(), { animate: false });
      if (window.matchMedia(WIDE).matches) {
        map.panBy([-Math.round(element.clientWidth * 0.17), 0], { animate: false });
      }
    };
    place();

    let timer;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(place, 120);
    });
    observer.observe(element);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      map.remove();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      role="region"
      aria-label="Map showing Purity Water Clinic in Mukkam, Kozhikode"
    />
  );
}
