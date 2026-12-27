"""Optional development tool. Regenerate the checked-in SVG paths with GDAL and the
public-domain Natural Earth 1:10m administrative layer bundled in QGIS.
Run from the repository root with the path to world_map.gpkg.
"""
import json
import sys
from pathlib import Path
from osgeo import ogr, osr

# Names here are identifiers in the QGIS Natural Earth v4.1.0 data, including
# two nonstandard spellings used by that release.
GROUPS = {
    "paris": "Paris|Essonne|Hauts-de-Seine|Seine-Saint-Denis|Seien-et-Marne|Val-de-Marne|Val-d'Oise|Yvelines",
    "provence": "Hautes-Alpes|Alpes-de-Haute-Provence|Alpes-Maritimes|Bouches-du-Rhône|Var|Vaucluse",
    "brittany": "Côtes-d'Armor|Finistère|Ille-et-Vilaine|Morbihan",
    "alsace": "Bas-Rhin|Haute-Rhin",
    "loire": "Cher|Eure-et-Loir|Indre|Indre-et-Loire|Loiret|Loir-et-Cher",
    "bordeaux": "Charente|Charente-Maritime|Corrèze|Creuse|Deux-Sèvres|Dordogne|Gironde|Haute-Vienne|Landes|Lot-et-Garonne|Pyrénées-Atlantiques|Vienne",
}
CITIES = {
    "paris": (2.3522, 48.8566), "provence": (5.3698, 43.2965),
    "brittany": (-1.6778, 48.1173), "alsace": (7.7521, 48.5734),
    "loire": (1.9093, 47.9030), "bordeaux": (-0.5792, 44.8378),
}


def project(x, y):
    # Lambert-93 metres to a 480 x 464 viewport
    return [round((x - 50000) / 2600), round((7200000 - y) / 2600)]


def outline(polygons):
    collection = ogr.Geometry(ogr.wkbMultiPolygon)
    for geometry in polygons:
        for polygon in geometry:
            collection.AddGeometry(polygon)
    merged = collection.UnionCascaded().SimplifyPreserveTopology(4000)
    result = []
    for polygon in ([merged] if merged.GetGeometryName() == 'POLYGON' else merged):
        if polygon.GetArea() < 2e8:
            continue
        points = [project(*xy) for xy in polygon.GetGeometryRef(0).GetPoints()[:-1]]
        result.append('M' + ' '.join(f'{x},{y}' for x,y in points) + 'Z')
    return ''.join(result)


ogr.UseExceptions()
source = ogr.Open(sys.argv[1])
layer = source.GetLayerByName('states_provinces')
layer.SetAttributeFilter("iso_a2='FR'")
start = layer.GetSpatialRef()
start.SetAxisMappingStrategy(osr.OAMS_TRADITIONAL_GIS_ORDER)
end = osr.SpatialReference()
end.ImportFromEPSG(2154)
transform = osr.CoordinateTransformation(start,end)
departments = {}
for feature in layer:
    geometry = feature.GetGeometryRef().Clone()
    if geometry.GetEnvelope()[2] < 41:
        continue
    geometry.Transform(transform)
    departments[feature['name']] = geometry
paths = {"outline": outline(departments.values())}
for key, group in GROUPS.items():
    paths[key] = {
        "path": outline(departments[name] for name in group.split('|')),
        "city": project(*transform.TransformPoint(*CITIES[key])[:2])
    }
Path('src/data/france-map.json').write_text(json.dumps(paths, indent=2)+'\n')
