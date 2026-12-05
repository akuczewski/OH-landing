/** Dane strukturalne schema.org. `<` zamieniony, żeby treść z CMS nie mogła zamknąć tagu script. */
export default function JsonLd({ data }: { data: unknown }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}
