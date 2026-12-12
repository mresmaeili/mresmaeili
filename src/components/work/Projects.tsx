import { getPosts } from '@/app/utils';
import { Flex } from '@/once-ui/components';

import { ProjectCard } from '@/components';
import { NextjsPortalMockup } from '@/components/NextjsPortalMockup';

interface ProjectsProps {
    range?: [number, number?];
    locale: string;
}

export function Projects({ range, locale }: ProjectsProps) {
    const allProjects = getPosts('work', locale);

    const sortedProjects = allProjects.sort((a, b) => {
        const orderA = a.metadata.order;
        const orderB = b.metadata.order;
        const publishedAtOrder =
            new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();

        if (orderA !== undefined && orderB !== undefined) {
            return orderA - orderB || publishedAtOrder || a.slug.localeCompare(b.slug);
        }

        if (orderA !== undefined) {
            return -1;
        }

        if (orderB !== undefined) {
            return 1;
        }

        return publishedAtOrder || a.slug.localeCompare(b.slug);
    });

    const displayedProjects = range
        ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
        : sortedProjects;

    return (
        <Flex
            fillWidth gap="l" marginBottom="40" paddingX="l"
            direction="column">
            {displayedProjects.map((post) => (
                <ProjectCard
                    key={post.slug}
                    href={`work/${post.slug}`}
                    images={post.metadata.images}
                    title={post.metadata.title}
                    subtitle={post.metadata.subtitle}
                    preview={post.metadata.preview === 'nextjs-portal' ? <NextjsPortalMockup /> : undefined}
                    description={post.metadata.summary}
                    content={post.content}
                    avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}/>
            ))}
        </Flex>
    );
}