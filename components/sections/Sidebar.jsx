"use client";

import { getDocumentsByAuthor, getDocumentsByCategory, getDocumentsByTag } from "@/utils/doc-util";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const Sidebar = ({ docs }) => {
    const pathName = usePathname();
    const [rootNode, setRootNode] = useState([]);
    const [nonRootNode, setNonRootNode] = useState({});

    useEffect(() => {
        let matchedDocs = docs;

        if (pathName.includes('/tag')) {
            const tag = pathName.split('/tag/')[1];
            matchedDocs = getDocumentsByTag(docs, tag);
        }

        else if (pathName.includes('/category')) {
            const category = pathName.split('/category/')[1];
            matchedDocs = getDocumentsByCategory(docs, category);
        }

        else if (pathName.includes('/author')) {
            const author = decodeURIComponent(pathName.split('/author/')[1]);
            matchedDocs = getDocumentsByAuthor(docs, author);
        }

        const roots = matchedDocs.filter((doc) => !doc.parent);
        const nonRoots = Object.groupBy(matchedDocs.filter((doc) => doc.parent), ({ parent }) => parent);

        const nonRootsKeys = Reflect.ownKeys(nonRoots);
        nonRootsKeys.forEach(key => {
            const foundInRoot = roots.find((root) => root.id === key);

            if (!foundInRoot) {
                const foundInDocs = docs.find((doc) => doc.id === key);
                roots.push(foundInDocs);
            }
        })

        roots.sort((a, b) => {
            if (a.order < b.order) {
                return -1;
            }
            if (a.order > b.order) {
                return 1;
            }
            return 0;
        })

        setRootNode([...roots]);
        setNonRootNode({...nonRoots});
    }, [pathName]);

    return (
        <nav className="lg:block my-10">
            <ul>
                <div className="relative mt-3 pl-2">
                    <div className="absolute inset-x-0 top-0 bg-zinc-800/2.5 will-change-transform dark:bg-white/2.5"></div>
                    <div className="absolute inset-y-0 left-2 w-px bg-zinc-900/10 dark:bg-white/5"></div>
                    <div className="absolute left-2 h-6 w-px bg-emerald-500"></div>
                    <ul role="list" className="border-l border-transparent">
                        {rootNode.map((root) => (
                            <li key={root.id} className="relative">
                                <Link
                                    aria-current="page"
                                    className="flex justify-between gap-2 py-1 pl-4 pr-3 text-sm text-zinc-900 transition dark:text-white"
                                    href={`/docs/${root.id}`}
                                >
                                    <span className="truncate">
                                        {root.title}
                                    </span>
                                </Link>
                                {nonRootNode[root.id] && (
                                    <ul
                                        role="list"
                                        className="border-l border-transparent"
                                    >
                                        {nonRootNode[root.id].map(
                                            (subRoot) => (
                                                <li key={subRoot.id}>
                                                    <Link
                                                        className="flex justify-between gap-2 py-1 pl-7 pr-3 text-sm text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                                                        href={`/docs/${root.id}/${subRoot.id}`}
                                                    >
                                                        <span className="truncate">
                                                            {subRoot.title}
                                                        </span>
                                                    </Link>
                                                </li>
                                            )
                                        )}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </ul>
        </nav>
    );
};

export default Sidebar;