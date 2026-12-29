import { MiniLoader } from "@/components/ui/mini-loader"

export default function MiniLoaderSizes() {
  return (
    <div className="flex items-end gap-8">
      <MiniLoader variant="fold" label="Loading, small" className="size-4" />
      <MiniLoader variant="fold" label="Loading, medium" className="size-6 text-muted-foreground" />
      <MiniLoader variant="fold" label="Loading, large" className="size-10 text-brand" />
      <MiniLoader variant="tumble" label="Loading, very large" className="size-16" />
    </div>
  )
}
