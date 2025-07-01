import Link from "next/link"

const Tag = ({ tag }) => {
    return (
        <Link
            key={tag}
            href={`/tags/${tag}`}
            className="bg-gray-200 dark:bg-emerald-600 text-emerald-500 dark:text-emerald-200 text-sm font-medium me-2 px-3 py-1 rounded-full cursor-pointer"
        >
            #{tag}
        </Link>
    )
}

export default Tag
