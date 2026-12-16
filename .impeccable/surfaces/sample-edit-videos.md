# Sample Edit Videos

Scope: extend the existing portfolio after Projects, including desktop and mobile navigation.
Mode: Experience. Visitors browse Daniel's work. The user supplied four MP4s in dist/Sample Edits, replacing the earlier empty-section request. Use those files and titles derived from their names.
Build: code first, inheriting the existing surface. Copy supplied videos into public/Sample Edits before building, and extract real frames for lightweight posters. No new dependencies.

## Direction contract

**THESIS:** Let visitors watch the four supplied video samples directly in the portfolio.

**OWN-WORLD:** Inherit the portfolio's stone surfaces, white bordered panels, blue focus accent, system sans typography, and shared Section heading and spacing.

**STORY:** Visitors jump to Sample Edit Videos after Projects, recognize the actual work from frame posters, and play, seek, mute, or expand a video using native controls. Direct links provide another way to open each file.

**FIRST VIEWPORT:** The shared uppercase heading introduces two samples in a two-column grid on wider screens and one column on phones. A centered Show more button below reveals the remaining samples and becomes Show less. Each white bordered card presents a 16:9 preview, title, and direct link. A labeled play button replaces the preview with a native video player on click, avoiding media requests and idle loading indicators; playing a sample pauses the others.

**FORM:** Local extension; seed: none (unavailable). Responsive video cards follow the incumbent composition. Retain the empty state if the owner clears the data, and show a direct-link recovery message on playback failure.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Existing visual system remains unchanged; no DESIGN.md exists. Poster provenance is recorded in sample-edit-video-posters.json beside this brief. The native skill engine is unavailable in this sandbox, so review uses the installed browser.
