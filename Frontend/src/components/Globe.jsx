import { useRef, useEffect, useState } from 'react';
import GlobeGL from 'react-globe.gl';
import { feature } from 'topojson-client';

const CONTINENT_COLORS = {
    'Africa': '#D85A30',
    'Asia': '#BA7517',
    'Europe': '#7F77DD',
    'North America': '#378ADD',
    'South America': '#1D9E75',
    'Oceania': '#639922',
    'Antarctica': '#888780',
};

const CONTINENT_EMOJI = {
    'Africa': '🦁',
    'Asia': '🗼',
    'Europe': '🏰',
    'North America': '🗽',
    'South America': '🌿',
    'Oceania': '🦘',
    'Antarctica': '🧊',
};

const COUNTRY_TO_CONTINENT = {
    12: 'Africa', 24: 'Africa', 72: 'Africa', 108: 'Africa', 120: 'Africa', 140: 'Africa',
    174: 'Africa', 175: 'Africa', 178: 'Africa', 180: 'Africa', 204: 'Africa', 226: 'Africa',
    231: 'Africa', 232: 'Africa', 262: 'Africa', 266: 'Africa', 288: 'Africa', 324: 'Africa',
    384: 'Africa', 404: 'Africa', 426: 'Africa', 430: 'Africa', 434: 'Africa', 450: 'Africa',
    454: 'Africa', 466: 'Africa', 508: 'Africa', 516: 'Africa', 562: 'Africa', 566: 'Africa',
    646: 'Africa', 678: 'Africa', 686: 'Africa', 694: 'Africa', 706: 'Africa', 710: 'Africa',
    716: 'Africa', 729: 'Africa', 748: 'Africa', 768: 'Africa', 788: 'Africa', 800: 'Africa',
    818: 'Africa', 834: 'Africa', 894: 'Africa', 736: 'Africa',

    4: 'Asia', 48: 'Asia', 50: 'Asia', 64: 'Asia', 96: 'Asia', 104: 'Asia', 116: 'Asia',
    144: 'Asia', 156: 'Asia', 158: 'Asia', 356: 'Asia', 360: 'Asia', 364: 'Asia', 368: 'Asia',
    376: 'Asia', 392: 'Asia', 398: 'Asia', 400: 'Asia', 408: 'Asia', 410: 'Asia', 414: 'Asia',
    418: 'Asia', 422: 'Asia', 458: 'Asia', 462: 'Asia', 496: 'Asia', 512: 'Asia', 524: 'Asia',
    586: 'Asia', 608: 'Asia', 634: 'Asia', 682: 'Asia', 702: 'Asia', 704: 'Asia', 760: 'Asia',
    762: 'Asia', 764: 'Asia', 784: 'Asia', 792: 'Asia', 860: 'Asia', 887: 'Asia',
    51: 'Asia', 31: 'Asia', 268: 'Asia', 417: 'Asia', 626: 'Asia', 275: 'Asia',

    8: 'Europe', 20: 'Europe', 40: 'Europe', 56: 'Europe', 70: 'Europe', 100: 'Europe',
    112: 'Europe', 191: 'Europe', 196: 'Europe', 203: 'Europe', 208: 'Europe', 233: 'Europe',
    246: 'Europe', 250: 'Europe', 276: 'Europe', 300: 'Europe', 336: 'Europe', 348: 'Europe',
    352: 'Europe', 372: 'Europe', 380: 'Europe', 428: 'Europe', 438: 'Europe', 440: 'Europe',
    442: 'Europe', 470: 'Europe', 492: 'Europe', 498: 'Europe', 499: 'Europe', 528: 'Europe',
    578: 'Europe', 616: 'Europe', 620: 'Europe', 642: 'Europe', 643: 'Europe', 674: 'Europe',
    688: 'Europe', 703: 'Europe', 705: 'Europe', 752: 'Europe', 756: 'Europe', 804: 'Europe',
    807: 'Europe', 826: 'Europe',

    28: 'North America', 44: 'North America', 52: 'North America', 84: 'North America',
    124: 'North America', 188: 'North America', 192: 'North America', 214: 'North America',
    222: 'North America', 308: 'North America', 312: 'North America', 320: 'North America',
    332: 'North America', 340: 'North America', 388: 'North America', 474: 'North America',
    484: 'North America', 500: 'North America', 530: 'North America', 558: 'North America',
    591: 'North America', 630: 'North America', 659: 'North America', 660: 'North America',
    662: 'North America', 670: 'North America', 780: 'North America', 796: 'North America',
    840: 'North America', 850: 'North America', 534: 'North America', 535: 'North America',
    304: 'North America',

    32: 'South America', 68: 'South America', 76: 'South America', 152: 'South America',
    170: 'South America', 218: 'South America', 238: 'South America', 254: 'South America',
    328: 'South America', 600: 'South America', 604: 'South America', 740: 'South America',
    858: 'South America', 862: 'South America',

    36: 'Oceania', 242: 'Oceania', 296: 'Oceania', 316: 'Oceania', 520: 'Oceania',
    540: 'Oceania', 548: 'Oceania', 554: 'Oceania', 570: 'Oceania', 580: 'Oceania',
    583: 'Oceania', 584: 'Oceania', 585: 'Oceania', 598: 'Oceania', 882: 'Oceania',
    90: 'Oceania', 184: 'Oceania',

    10: 'Antarctica',
};

const getContinent = (id) => {
    return COUNTRY_TO_CONTINENT[Number(id)] || 'Unknown';
};

export default function Globe({ onContinentClick }) {
    const globeRef = useRef();
    const [countries, setCountries] = useState([]);
    const [hovered, setHovered] = useState(null);

    useEffect(() => {
        fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
            .then(r => r.json())
            .then(topoData => {
                const geojson = feature(topoData, topoData.objects.countries);
                setCountries(geojson.features);
            });
    }, []);

    useEffect(() => {
        if (!globeRef.current) return;
        const controls = globeRef.current.controls();
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.5;
        controls.enableZoom = false;
    }, []);

    return (
        <GlobeGL
            ref={globeRef}
            width={600}
            height={600}
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
            backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"

            polygonsData={countries}

            // ✅ HERE — polygonCapColor is a prop on GlobeGL
            polygonCapColor={d => {
                const c = getContinent(d.id);
                if (c === 'Unknown') return 'rgba(255,255,255,0.1)';
                const hex = CONTINENT_COLORS[c];
                return d === hovered ? hex + 'ff' : hex + '88';
            }}

            polygonAltitude={d => d === hovered ? 0.06 : 0.01}

            polygonSideColor={d => {
                const c = getContinent(d.id);
                if (c === 'Unknown') return 'rgba(255,255,255,0.05)';
                return CONTINENT_COLORS[c] + '44';
            }}

            polygonStrokeColor={() => 'rgba(255,255,255,0.2)'}

            polygonLabel={d => {
                const c = getContinent(d.id);
                if (c === 'Unknown') return '';
                const emoji = CONTINENT_EMOJI[c] || '';
                return `
                    <div style="background:rgba(10,20,40,0.9);color:white;padding:8px 16px;
                    border-radius:8px;font-size:14px;font-weight:500;font-family:sans-serif">
                        ${emoji} ${c}
                    </div>
                `;
            }}

            onPolygonHover={p => setHovered(p)}

            onPolygonClick={d => {
                const c = getContinent(d.id);
                if (c !== 'Unknown' && onContinentClick) onContinentClick(c);
            }}

            polygonsTransitionDuration={200}
        />
    );
}