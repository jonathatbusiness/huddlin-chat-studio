# Rendering engine

`calculateArtworkLayout` measures text with Canvas `measureText()` using the same Arial font settings as the SVG. It wraps paragraphs and preserves explicit line breaks. Long tokens are split by `Intl.Segmenter` grapheme boundaries. For each message it calculates metadata lines, bubble width, bubble height, avatar position, and vertical block height. It tries Standard, Compact, and Minimum profiles in order. If Minimum exceeds the available region, preview navigation and export are disabled; the draft text remains editable.

The renderer receives this layout and a draft. The editor capacity indicator and preview use the same layout function. Export clones the displayed SVG, sets its namespace and exact dimensions, serializes it, draws it to a 1080 × 1080 Canvas, and downloads a PNG Blob. Artwork colors are explicit SVG attributes and the background is opaque.
