import { defineCategory } from "./build";

// Tags: pg = polygon, p7 = more than six sides, p10 = ten or more sides, qd = quadrilateral,
// tr = kind of triangle, st = star polygon, cv = curved 2D shape, sp = spiral, sy = symbol shape,
// 3d = solid or surface, c3 = curved 3D shape, ph = polyhedron, pl = Platonic solid, pp = prism or
// pyramid, ar = Archimedean solid, fr = fractal, pe = named after a person
const data = `
# Polygons
pg: Triangle
pg: Quadrilateral
pg: Pentagon
pg: Hexagon
pg: Polygon
pg p7: Heptagon | Septagon
pg p7: Octagon
pg p7: Nonagon | Enneagon
pg p7: Apeirogon
pg p7 p10: Decagon
pg p7 p10: Hendecagon | Undecagon
pg p7 p10: Dodecagon
pg p7 p10: Tridecagon
pg p7 p10: Tetradecagon
pg p7 p10: Pentadecagon
pg p7 p10: Hexadecagon
pg p7 p10: Icosagon
pg p7 p10: Triacontagon
pg p7 p10: Hectogon
pg p7 p10: Chiliagon
pg p7 p10: Myriagon
pg p7 p10: Megagon
pg qd: Square
pg qd: Rectangle | Oblong
pg qd: Rhombus | Diamond
pg qd: Parallelogram
pg qd: Trapezoid | Trapezium
pg qd: Kite | Deltoid
pg qd: Isosceles Trapezoid
pg tr: Equilateral Triangle
pg tr: Isosceles Triangle
pg tr: Scalene Triangle
pg tr: Right Triangle | Right-angled Triangle
pg tr: Acute Triangle
pg tr: Obtuse Triangle
tr cv pe: Reuleaux Triangle
pg st: Pentagram
pg st: Hexagram | Star of David
pg st: Heptagram
pg st: Octagram
pg st: Enneagram
pg st: Decagram
pg st: Dodecagram
# Curved 2D shapes
cv: Circle
cv: Ellipse | Oval
cv: Semicircle
cv: Crescent | Lune
cv: Annulus | Ring
cv: Sector
cv: Segment
cv sy: Heart
cv sy: Teardrop
cv: Arbelos
cv: Cardioid
cv: Lemniscate | Figure Eight | Infinity Symbol
cv: Parabola
cv: Hyperbola
cv: Astroid
cv: Superellipse | Squircle
cv: Stadium
cv: Vesica Piscis
cv sp: Spiral
cv sp pe: Archimedean Spiral
cv sp pe: Fermat's Spiral | Fermat Spiral
cv sp: Logarithmic Spiral
cv sp: Golden Spiral
cv sp pe: Fibonacci Spiral
cv sp pe: Euler Spiral
cv pe: Cassini Oval
cv pe: Lemniscate of Bernoulli
# Symbols
sy: Star
sy: Arrow
sy: Cross
sy: Spade
sy: Club
sy: Chevron
sy: Lightning Bolt
sy: Shield
sy: Speech Bubble
# 3D shapes
3d c3: Sphere
3d c3: Cone
3d c3: Cylinder
3d c3: Torus
3d c3: Ellipsoid
3d c3: Hemisphere
3d c3: Paraboloid
3d c3: Hyperboloid
3d c3: Spheroid
3d c3: Capsule
3d c3: Frustum
3d c3 pe: Mobius Strip | Möbius Strip
3d c3 pe: Klein Bottle
3d ph pl: Tetrahedron | Triangular Pyramid
3d ph pl: Cube | Hexahedron
3d ph pl: Octahedron
3d ph pl: Dodecahedron
3d ph pl: Icosahedron
3d ph pp: Prism
3d ph pp: Triangular Prism
3d ph pp: Pentagonal Prism
3d ph pp: Hexagonal Prism
3d ph pp: Square Pyramid
3d ph pp: Pyramid
3d ph pp: Pentagonal Pyramid
3d ph pp: Cuboid | Rectangular Prism
3d ph pp: Antiprism
3d ph: Polyhedron
3d ph: Parallelepiped
3d ph: Rhombohedron
3d ph: Rhombic Dodecahedron
3d ph: Triangular Bipyramid
3d ph: Stellated Dodecahedron
3d ph pe: Johnson Solid
3d ph pe: Kepler-Poinsot Polyhedron
3d ph ar: Truncated Tetrahedron
3d ph ar: Cuboctahedron
3d ph ar: Truncated Cube
3d ph ar: Truncated Octahedron
3d ph ar: Rhombicuboctahedron
3d ph ar: Truncated Cuboctahedron
3d ph ar: Snub Cube
3d ph ar: Icosidodecahedron
3d ph ar: Truncated Dodecahedron
3d ph ar: Truncated Icosahedron
3d ph ar: Rhombicosidodecahedron
3d ph ar: Truncated Icosidodecahedron
3d ph ar: Snub Dodecahedron
3d: Helix
# Fractals and impossible shapes
fr pe: Sierpinski Triangle | Sierpinski Gasket
fr pe: Koch Snowflake | Koch Curve
fr pe: Mandelbrot Set
fr pe: Julia Set
fr pe: Menger Sponge
fr pe: Cantor Set
fr pe: Hilbert Curve
fr pe: Peano Curve
fr pe: Sierpinski Carpet
fr pe: Barnsley Fern
fr pe: Apollonian Gasket
fr: Dragon Curve
pe: Penrose Triangle
pe: Penrose Tiling
`;

export const shapes = defineCategory({
  slug: "shapes",
  name: "Shapes",
  data,
  sets: [
    [
      ["*", "Name a shape."],
      ["pg", "Name a polygon."],
      ["qd", "Name a quadrilateral."],
      ["tr", "Name a kind of triangle."],
      ["st", "Name a star polygon (like the pentagram)."],
      ["p7", "Name a polygon with more than six sides."],
      ["p10", "Name a polygon with ten or more sides."],
    ],
    [
      ["*", "Name a shape."],
      ["3d", "Name a 3D shape."],
      ["ph", "Name a polyhedron (a solid with flat faces)."],
      ["c3", "Name a curved 3D shape or surface."],
      ["pl", "Name one of the five Platonic solids."],
      ["pp", "Name a kind of prism or pyramid."],
      ["ar", "Name an Archimedean solid."],
    ],
    [
      ["*", "Name a shape."],
      ["cv", "Name a 2D shape with a curved edge."],
      ["sy", "Name a shape used as a symbol (like a heart)."],
      ["sp", "Name a kind of spiral."],
      ["fr", "Name a fractal."],
      ["pe", "Name a shape named after a person."],
      ["^t", "Name a shape that starts with T."],
    ],
  ],
});
