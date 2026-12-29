import { ThemedArt } from '@/components/ThemedArt';

// A small 3D scene per project, rendered by blender/work.py: a leaf under a scanner, tracked boxes
// crossing a counting line, parts with one defect, a QR code feeding orders, a dashboard, a hub of
// roles, isolated tenants, a kanban board. Decorative only: no data, not screenshots.
export function WorkArt({ slug }: { slug: string }) {
  return (
    <div className="work-art" aria-hidden="true">
      <ThemedArt night={`/art/work/${slug}-night.webp`} day={`/art/work/${slug}-day.webp`} width={1000} height={500} />
    </div>
  );
}
