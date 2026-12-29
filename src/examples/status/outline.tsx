import { Status } from "@/components/ui/status";

export default function StatusOutline() {
  return (
    <div className="grid justify-items-center gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        <Status appearance="outline" variant="success">Live</Status>
        <Status appearance="outline" variant="brand" pulse>Recording</Status>
        <Status appearance="outline" hollow>Draft</Status>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Status appearance="outline" size="sm" variant="success">Live</Status>
        <Status appearance="outline" size="sm" variant="brand" pulse>Recording</Status>
        <Status appearance="outline" size="sm" hollow>Draft</Status>
      </div>
    </div>
  );
}
