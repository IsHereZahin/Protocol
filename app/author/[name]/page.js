import ContentDisplay from "@/components/ContentDisplay";
import { getDocuments } from "@/lib/doc";
import { getDocumentsByAuthor } from "@/utils/doc-util";

export default function AuthorPage({ params: { name } }) {
    const decodedName = decodeURIComponent(name);
    const docs = getDocuments();
    const matchedDocs = getDocumentsByAuthor(docs, decodedName);

    return (
        <ContentDisplay id={matchedDocs[0].id} />
    )
}