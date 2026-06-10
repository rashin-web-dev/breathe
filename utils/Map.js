
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, useMap, Circle,Popup } from 'react-leaflet';
import { iconPerson } from './Icon';

export function ChangeView({ coords }) {
    const map = useMap();
    map.setView(coords, 17);
    return null;
}

export default function Map({geoData, zoom}) {

    const center = ["35.75578", "51.32727"];

    const fillBlueOptions = { fillColor: "red" };

    return (
        <MapContainer  preferCanvas={true}
            center={center}
            zoom={17}
            scrollWheelZoom={true}
            style={{ height: "36rem", width: "100%", zIndex:10 }}>
            <TileLayer
                attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Circle
                center={center}
                pathOptions={fillBlueOptions}
                radius={10}
            />
                 {/* <Marker position={[35.75578, 51.32727]}  /> */}
                {/* <Marker
                  position={[35.75578, 51.32727]}
                  icon={ iconPerson }
                  >
                </Marker> */}

            {/* {geoData.lat && geoData.lng && (
                <Marker position={[geoData.lat, geoData.lng]} />
            )}
            <ChangeView coords={center} /> */}
        </MapContainer>
    );
}
