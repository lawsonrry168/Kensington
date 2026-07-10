import { notFound } from "next/navigation";
import { UpdateForm } from "@/components/UpdateForm";
import { getUpdateBySlug } from "@/lib/updates";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export default async function EditUpdatePage({ params }: Props) {
  const { slug } = await params;
  const update = getUpdateBySlug(slug);
  if (!update) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl text-ink">Edit update</h1>
      <p className="mt-1 text-sm text-muted">{update.slug}.md</p>
      <div className="mt-8">
        <UpdateForm mode="edit" initial={update} />
      </div>
    </div>
  );
}
