export function getDocumentsByCategory(docs, category) {
    return docs.filter((doc) => doc.category === category);
}

export function getDocumentsByAuthor(docs, author) {
  return docs.filter(doc => doc.author?.toLowerCase() === author.toLowerCase());
}


export function getDocumentsByTag(docs, tag) {
    return docs.filter((doc) => doc.tags.some((t) => t === tag));
}