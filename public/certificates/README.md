# Certificate Images Placement

Place scanned certificate images (`.jpg`, `.png`, or `.webp`) in this folder:
- `public/certificates/caddesk-civil-cad.jpg`
- `public/certificates/autodesk-revit-structure.jpg`
- `public/certificates/iit-roorkee-autocad.jpg`

Then update `imageUrl` in `src/data/certificates.ts` to point to `/certificates/<filename>`.
Until then, the certificate gallery displays verified credential cards with a lightbox view and links to the original Google Sites certificate page.
