# Design system

Editor colors, spacing, focus rings, borders, and shadows are CSS custom properties in `src/styles/tokens.css`. Component layout belongs in adjacent CSS Modules. The editor uses neutral surfaces and restrained purple accents. The artwork has a separate fixed palette in `ChatArtwork.tsx`; its SVG values are explicit so PNG serialization retains them.

The artwork shell is fixed at 1080 × 1080. The header is 84 px high, the sidebar is 134 px wide, and the composer starts at (164, 922). Message text changes only through the three bounded layout profiles.
