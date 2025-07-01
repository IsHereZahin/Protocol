import { getDocumentContent } from "@/lib/doc";
import Link from "next/link";
import Tag from "./ui/Tag";

export default async function ContentDisplay({ id }) {
    const documentContent = await getDocumentContent(id);
    console.log(documentContent);

    return (
        <article className="prose dark:prose-invert">
            <h1 className="text-3xl font-extrabold text-gray-800 dark:text-white mb-2">
                {documentContent.title}
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                Published On: <time className="font-semibold">{documentContent.date}</time> by{' '}
                <Link href={`/author/${documentContent.author}`} className="text-emerald-600 hover:underline">
                    {documentContent.author}
                </Link>{' '}
                under the{' '}
                <Link href={`/category/${documentContent.category}`} className="text-emerald-600 hover:underline">
                    {documentContent.category}
                </Link>{' '}
                category.
            </p>

            <div className="flex gap-2 mb-6">
                {documentContent.tags.map((tag) => (
                    <Tag key={tag} tag={tag} />
                ))}
            </div>

            <section
                className="markdown-content prose prose-emerald max-w-none leading-relaxed text-gray-800 dark:text-gray-200"
                dangerouslySetInnerHTML={{ __html: documentContent.contentHtml }}
            />
        </article>
    );
}