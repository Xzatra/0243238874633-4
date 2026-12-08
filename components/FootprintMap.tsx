import { useEffect, useMemo, useRef, useState } from "react";
import { geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import type { GeoProjection } from "d3-geo";
import { select } from "d3-selection";
import "d3-transition";
import { zoom, zoomIdentity, zoomTransform } from "d3-zoom";
import type { ZoomBehavior, ZoomTransform } from "d3-zoom";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import type { FeatureCollection, Geometry } from "geojson";
import { Minus, Plus, Scan } from "lucide-react";
import worldTopology from "world-atlas/countries-110m.json";
import { Button } from "@/components/ui/button";
import { focusZoomById, footprintLocations } from "@/lib/footprint";

const MIN_ZOOM = 1;
const MAX_ZOOM = 14;
const LABEL_ZOOM = 2.2;

type World = FeatureCollection<Geometry>;

let worldCache: World | undefined;
function world(): World {
  if (!worldCache) {
    const topology = worldTopology as unknown as Topology;
    const countries = topology.objects["countries"] as GeometryCollection | undefined;
    worldCache = countries
      ? (feature(topology, countries) as unknown as World)
      : { type: "FeatureCollection", features: [] };
  }
  return worldCache;
}

// Google-style zoom levels are not meaningful here: map them to a scale factor
// where 1 shows the whole world and MAX_ZOOM shows a single harbour.
function scaleFor(zoomLevel: number) {
  return Math.min(MAX_ZOOM, Math.max(2.4, Math.pow(1.5, zoomLevel - 4)));
}

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function flyTo(
  svgElement: SVGSVGElement,
  behaviour: ZoomBehavior<SVGSVGElement, unknown>,
  target: ZoomTransform,
  duration: number,
) {
  const svg = select(svgElement);
  if (duration <= 0) svg.call(behaviour.transform, target);
  else svg.transition().duration(duration).call(behaviour.transform, target);
}

export function FootprintMap({ selected, onSelect }: { selected: string | null; onSelect: (id: string | null) => void }) {
  const container = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const behaviour = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new ResizeObserver((entries) => {
      const box = entries[0]?.contentRect;
      if (box) setSize({ width: Math.round(box.width), height: Math.round(box.height) });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const view = useMemo(() => {
    if (size.width < 2 || size.height < 2) return null;
    const projection: GeoProjection = geoNaturalEarth1().fitExtent(
      [[8, 8], [size.width - 8, size.height - 8]],
      world(),
    );
    const path = geoPath(projection);
    return {
      projection,
      land: world().features.map((item) => path(item) ?? "").filter((item) => item.length > 0),
      grid: path(geoGraticule10()) ?? "",
      pins: footprintLocations.map((location) => ({
        ...location,
        point: projection([location.lng, location.lat]),
      })),
    };
  }, [size.width, size.height]);

  useEffect(() => {
    const svgElement = svgRef.current;
    if (!svgElement || !view) return;
    const svg = select(svgElement);
    const behaviourInstance = zoom<SVGSVGElement, unknown>()
      .scaleExtent([MIN_ZOOM, MAX_ZOOM])
      .translateExtent([[0, 0], [size.width, size.height]])
      // Cooperative gestures: scrolling the page keeps scrolling the page, and
      // the map only zooms when the reader holds ctrl (or cmd) while scrolling.
      .filter((event: WheelEvent | MouseEvent | TouchEvent) => {
        if (event.type === "wheel") return event.ctrlKey || event.metaKey;
        return !("button" in event) || event.button === 0;
      })
      .on("zoom", (event: { transform: ZoomTransform }) => {
        const transform = event.transform;
        svg.select<SVGGElement>(".map-layer").attr("transform", transform.toString());
        svg.selectAll<SVGGElement, unknown>(".pin-inner").attr("transform", `scale(${1 / transform.k})`);
        svg.selectAll<SVGTextElement, unknown>(".pin-label").attr("opacity", transform.k >= LABEL_ZOOM ? 1 : 0);

      });
    behaviour.current = behaviourInstance;
    svg.call(behaviourInstance);
    // Keep vertical page scrolling alive on touch screens.
    svg.style("touch-action", "pan-y");
    return () => {
      svg.on(".zoom", null);
      behaviour.current = null;
    };
  }, [view, size.width, size.height]);

  useEffect(() => {
    const svgElement = svgRef.current;
    const behaviourInstance = behaviour.current;
    if (!svgElement || !behaviourInstance || !view) return;
    const duration = reducedMotion() ? 0 : 750;
    const location = footprintLocations.find((item) => item.id === selected);
    const point = location ? view.projection([location.lng, location.lat]) : null;
    if (!location || !point) {
      flyTo(svgElement, behaviourInstance, zoomIdentity, duration);
      return;
    }
    const scale = scaleFor(focusZoomById[location.id] ?? location.zoom);
    flyTo(
      svgElement,
      behaviourInstance,
      zoomIdentity
        .translate(size.width / 2 - point[0] * scale, size.height / 2 - point[1] * scale)
        .scale(scale),
      duration,
    );
  }, [selected, view, size.width, size.height]);


  const step = (direction: 1 | -1) => {
    const svgElement = svgRef.current;
    const behaviourInstance = behaviour.current;
    if (!svgElement || !behaviourInstance) return;
    const current = zoomTransform(svgElement);
    const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, current.k * (direction === 1 ? 1.6 : 1 / 1.6)));
    const centre: [number, number] = [size.width / 2, size.height / 2];
    const anchored = zoomIdentity
      .translate(centre[0] - (centre[0] - current.x) * (next / current.k), centre[1] - (centre[1] - current.y) * (next / current.k))
      .scale(next);
    flyTo(svgElement, behaviourInstance, anchored, reducedMotion() ? 0 : 260);
  };

  return (
    <div className="relative min-h-[380px] bg-ink md:min-h-[500px]">
      <div ref={container} className="absolute inset-0 overflow-hidden" role="region" aria-label="Global Ocean network map">
        {view && (
          <svg ref={svgRef} width={size.width} height={size.height} className="block h-full w-full cursor-grab active:cursor-grabbing">
            <rect width={size.width} height={size.height} fill="var(--map-ocean)" />
            <g className="map-layer">
              <path d={view.grid} fill="none" stroke="var(--map-label)" strokeOpacity={0.14} strokeWidth={0.6} />
              {view.land.map((d, index) => (
                <path key={index} d={d} fill="var(--map-land)" stroke="var(--map-ocean)" strokeWidth={0.5} />
              ))}
              <g className="pins">
                {view.pins.map((pin) => (
                  <g
                    key={pin.id}
                    transform={pin.point ? `translate(${pin.point[0]},${pin.point[1]})` : undefined}
                    className="cursor-pointer outline-none"
                    role="button"
                    tabIndex={0}
                    aria-label={pin.country}
                    onClick={() => selectRef.current(pin.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        selectRef.current(pin.id);
                      }
                    }}
                  >
                    <g className="pin-inner">
                      {selected === pin.id && <circle r={13} fill="none" stroke="var(--map-pin)" strokeOpacity={0.45} strokeWidth={1.5} />}
                      <circle r={selected === pin.id ? 8 : 5.5} fill="var(--map-pin)" stroke="var(--map-ocean)" strokeWidth={2} />
                      <text className="pin-label" x={12} y={4} fontSize={11} fill="var(--map-label)" opacity={0} style={{ pointerEvents: "none" }}>
                        {pin.country}
                      </text>
                    </g>
                  </g>
                ))}
              </g>
            </g>
          </svg>
        )}
        <p className="pointer-events-none absolute bottom-3 left-4 text-[11px] tracking-wide text-ink-foreground/45">
          Hold ctrl and scroll to zoom · drag to pan
        </p>
      </div>
      <div className="absolute right-4 top-4 flex gap-1">
        <Button
          variant="ghost"
          size="icon"
          title="Show entire network"
          aria-label="Show entire network"
          onClick={() => {
            const svgElement = svgRef.current;
            const behaviourInstance = behaviour.current;
            if (svgElement && behaviourInstance) flyTo(svgElement, behaviourInstance, zoomIdentity, reducedMotion() ? 0 : 600);
          }}
          className="bg-ink text-ink-foreground"
        >
          <Scan />
        </Button>
        <Button variant="ghost" size="icon" title="Zoom in" aria-label="Zoom in" onClick={() => step(1)} className="bg-ink text-ink-foreground">
          <Plus />
        </Button>
        <Button variant="ghost" size="icon" title="Zoom out" aria-label="Zoom out" onClick={() => step(-1)} className="bg-ink text-ink-foreground">
          <Minus />
        </Button>
      </div>
    </div>
  );
}
