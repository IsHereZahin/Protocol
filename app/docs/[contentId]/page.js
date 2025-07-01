import ContentDisplay from "@/components/ContentDisplay";

export default function ContentPage ({ params: {contentId} }) {
    return (
        <ContentDisplay id={contentId} />
    )
}

// [...docs]
// export default function DocContentPage({ params: {docId} }) {
//     return (
//         <div>
//             <h1>{docId}</h1>
//         </div>
//     )
// }