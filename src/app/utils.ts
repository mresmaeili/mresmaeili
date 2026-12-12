import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

type Team = {
    name: string;
    role: string;
    avatar: string;
    linkedIn: string;
};

type Metadata = {
    title: string;
    seoTitle?: string;
    preview?: 'nextjs-portal';
    publishedAt: string;
    order?: number;
    summary: string;
    subtitle?: string;
    githubUrl?: string;
    githubLabel?: string;
    accessLabel?: string;
    provenanceNote?: string;
    image?: string;
    images: string[];
    team: Team[];
};

function getMDXFiles(dir: string) {
    if (!fs.existsSync(dir)) {
        throw new Error(`Directory not found: ${dir}`);
    }

    return fs.readdirSync(dir).filter((file) => path.extname(file) === '.mdx');
}

function readMDXFile(filePath: string) {
    if (!fs.existsSync(filePath)) {
        throw new Error(`File not found: ${filePath}`);
    }

    const rawContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(rawContent);

    const metadata: Metadata = {
        title: data.title || '',
        ...(typeof data.seoTitle === 'string' ? { seoTitle: data.seoTitle } : {}),
        ...(data.preview === 'nextjs-portal' ? { preview: data.preview } : {}),
        publishedAt: data.publishedAt,
        ...(typeof data.order === 'number' ? { order: data.order } : {}),
        summary: data.summary || '',
        ...(typeof data.subtitle === 'string' ? { subtitle: data.subtitle } : {}),
        ...(typeof data.githubUrl === 'string' ? { githubUrl: data.githubUrl } : {}),
        ...(typeof data.githubLabel === 'string' ? { githubLabel: data.githubLabel } : {}),
        ...(typeof data.accessLabel === 'string' ? { accessLabel: data.accessLabel } : {}),
        ...(typeof data.provenanceNote === 'string' ? { provenanceNote: data.provenanceNote } : {}),
        images: data.images || [],
        team: data.team || [],
    };

    return { metadata, content };
}

function getMDXData(dir: string) {
    const mdxFiles = getMDXFiles(dir);
    return mdxFiles.map((file) => {
        const { metadata, content } = readMDXFile(path.join(dir, file));
        const slug = path.basename(file, path.extname(file));

        return {
            metadata,
            slug,
            content,
        };
    });
}

export function getPosts(collection: 'blog' | 'work', locale: string) {
    const postsDir = collection === 'blog'
        ? path.join(process.cwd(), 'src', 'app', '[locale]', 'blog', 'posts', locale)
        : path.join(process.cwd(), 'src', 'app', '[locale]', 'work', 'projects', locale);

    return getMDXData(postsDir);
}

export function formatDate(date: string, includeRelative = false) {
    const currentDate = new Date();

    if (!date.includes('T')) {
        date = `${date}T00:00:00`;
    }

    const targetDate = new Date(date);
    const yearsAgo = currentDate.getFullYear() - targetDate.getFullYear();
    const monthsAgo = currentDate.getMonth() - targetDate.getMonth();
    const daysAgo = currentDate.getDate() - targetDate.getDate();

    let formattedDate = '';

    if (yearsAgo > 0) {
        formattedDate = `${yearsAgo}y ago`;
    } else if (monthsAgo > 0) {
        formattedDate = `${monthsAgo}mo ago`;
    } else if (daysAgo > 0) {
        formattedDate = `${daysAgo}d ago`;
    } else {
        formattedDate = 'Today';
    }

    const fullDate = targetDate.toLocaleString('en-us', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });

    if (!includeRelative) {
        return fullDate;
    }

    return `${fullDate} (${formattedDate})`;
}