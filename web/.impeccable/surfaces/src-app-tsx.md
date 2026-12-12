---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Poolside web app

Scope: the single page at web/src/App.tsx. Mode: Operate. Audience: backend and platform engineers sizing pools, reviewers of replica and pool changes. Job: see whether the services' pools fit in Postgres now, at the autoscale maximum and during a deploy, which service to trim, and whether each pool keeps up with its traffic. Content: the setup (YAML), the verdict, the house chart (signature) with a scene switch, a table of services with connections per scene and pool load, findings with line and fix, share and explain. Constraints: the setup never leaves the tab unless shared or explained (numbers only).

Owner away ("continue without stopping"); direction taken from the roll unattended, no decision page served.

## Direction contract

THESIS: Postgres is a theatre with a fixed number of seats. Every service books a block for each of its processes on each of its instances, whether anyone sits in them or not. The box office's question is the right one: on the night of the scale-up, or during the changeover when two casts are in the house, does everyone holding a ticket get a seat? Poolside draws the house as a box-office seating chart: one seat per connection, blocks coloured by service, house seats held back, and every ticket sold past the last seat printed outside the house in red. Refuses the category default: a progress bar against a limit.

OWN-WORLD: The box-office plan. Chart paper in pale blue-grey (#eef1f4), seats as small squares on a strict grid, ink outlines (#1c2330). Each service gets one block colour from a muted set (teal #2f7d7a, plum #7a4a7a, ochre-brown #8a6414, slate blue #44608f, moss #5e6f3a, clay #9a5a44) used only to tell services apart. House seats (reserved) solid ink; seats kept free (headroom) dashed outline. Overbooked red (#c62f2a, text #a32520) belongs only to connections past the limit and to findings that make Postgres refuse. Hanken Grotesk for words; Azeret Mono for numbers, names from the setup and settings. Square corners, 1px rules, no shadows, no gradients.

STORY: The engineer pastes the setup (or opens an example), reads the verdict, switches the house between Running now, At autoscale maximum and Deploying at maximum, sees which block spills into red, reads the service table for each pool's load and the size it needs, reads the findings with line and fix, then shares a link or asks for an explanation.

FIRST VIEWPORT: Ink header band: wordmark, Examples, Share, Explain. Left 5 of 12: setup editor and problems. Right 7: verdict, then the house chart with the scene switch (signature), then services, then findings.

FORM: Theatre box-office seating chart, candidate 5 of 7, seed:5a845b7ff9d76660. Signature move: the house. A grid of seats, one per connection Postgres accepts, filled in booking order by service block, then house seats, then headroom; tickets beyond the last seat appear as red seats in an "Overbooked" row printed outside the house wall, with the count beside them. The scene switch is a three-way segmented control labelled as performances. A legend names each block with its count. Raises: a strict calibrated rail for the seat grid and its count labels, with state carried by outline and dash, not only hue (from the emission-line plate); seams instead of shadow between sections (from the developer console); a name plate under each block (from the character catalog, taken only as the legend's name plates); exact length means exact quantity, a seat is one connection (from labanotation); small numbers hung in the margin beside the grid rows (from the centre-rail reference setting, taken as row counts in the margin); the scene switch as coupons torn from one wallet (from the ticket wallet, taken only as the switch's segmented coupons). All six challengers declined.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
