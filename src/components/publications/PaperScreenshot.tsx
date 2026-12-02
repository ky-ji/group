import Image from 'next/image';

export default function PaperScreenshot({ file, title }: { file: string; title: string }) {
    const src = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/papers/${file}`;
    return (
        <a href={src} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in">
            <Image src={src} alt={title} width={800} height={308} className="h-auto w-full rounded-lg border border-neutral-200" />
        </a>
    );
}
