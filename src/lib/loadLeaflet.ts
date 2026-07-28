/**
 * Client-only Leaflet entry. Import this via dynamic `import("@/lib/loadLeaflet")`
 * so Next bundles Leaflet through our module graph instead of a fragile
 * direct chunk of `node_modules/leaflet/dist/leaflet-src.js`.
 */
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default L;
