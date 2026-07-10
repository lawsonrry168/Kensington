import { UpdateForm } from "@/components/UpdateForm";

export default function NewUpdatePage() {
  return (
    <div>
      <h1 className="font-display text-3xl text-ink">New update</h1>
      <p className="mt-1 text-sm text-muted">Writes a Markdown file under content/updates.</p>
      <div className="mt-8">
        <UpdateForm mode="create" />
      </div>
    </div>
  );
}
