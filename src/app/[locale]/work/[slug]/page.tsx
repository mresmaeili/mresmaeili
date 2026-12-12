import { notFound } from 'next/navigation'
import { CustomMDX } from '@/components/mdx'
import { formatDate, getPosts } from '@/app/utils'
import { AvatarGroup, Button, Flex, Heading, SmartImage, Text } from '@/once-ui/components'
import { baseURL, renderContent } from '@/app/resources';
import { routing } from '@/i18n/routing';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import styles from './CaseStudyHeader.module.scss';
import { NextjsPortalMockup } from '@/components/NextjsPortalMockup';

interface WorkParams {
    params: Promise<{
        slug: string;
		locale: string;
    }>;
}

export async function generateStaticParams() {
	const locales = routing.locales;
    
    // Create an array to store all posts from all locales
    const allPosts = [];

    // Fetch posts for each locale
    for (const locale of locales) {
        const posts = getPosts('work', locale);
        allPosts.push(...posts.map(post => ({
            slug: post.slug,
            locale: locale,
        })));
    }

    return allPosts;
}

export async function generateMetadata({ params }: WorkParams) {
	const { slug, locale } = await params;
	let post = getPosts('work', locale).find((post) => post.slug === slug)
	
	if (!post) {
		return
	}

	let {
		title,
		seoTitle,
		publishedAt: publishedTime,
		summary: description,
		images,
		image,
		team,
	} = post.metadata
	let ogImage = image
		? `https://${baseURL}${image}`
		: `https://${baseURL}/og?title=${title}`;

	return {
		title: seoTitle ?? title,
		description,
		images,
		team,
		openGraph: {
			title: seoTitle ?? title,
			description,
			type: 'article',
			publishedTime,
			url: `https://${baseURL}/${locale}/work/${post.slug}`,
			images: [
				{
					url: ogImage,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [ogImage],
		},
	}
}

export default async function Project({ params }: WorkParams) {
	const { locale, slug } = await params;
	setRequestLocale(locale);
	let post = getPosts('work', locale).find((post) => post.slug === slug)

	if (!post) {
		notFound()
	}

	const t = await getTranslations();
	const { person } = renderContent(t);

	const avatars = post.metadata.team?.map((person) => ({
        src: person.avatar,
    })) || [];

	return (
		<Flex as="section"
			fillWidth maxWidth="m"
			direction="column" alignItems="center"
			gap="l">
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						'@context': 'https://schema.org',
						'@type': 'BlogPosting',
						headline: post.metadata.title,
						datePublished: post.metadata.publishedAt,
						dateModified: post.metadata.publishedAt,
						description: post.metadata.summary,
						image: post.metadata.image
							? `https://${baseURL}${post.metadata.image}`
							: `https://${baseURL}/og?title=${post.metadata.title}`,
							url: `https://${baseURL}/${locale}/work/${post.slug}`,
						author: {
							'@type': 'Person',
							name: person.name,
						},
					}),
				}}
			/>
			<Flex
				fillWidth maxWidth="xs" gap="16"
				direction="column">
				<Button
					href={`/${locale}/work`}
					variant="tertiary"
					size="s"
					prefixIcon="chevronLeft">
					Projects
				</Button>
				<Heading
					variant="display-strong-s">
					{post.metadata.title}
				</Heading>
				{(post.metadata.githubUrl || post.metadata.accessLabel) && (
					<>
						<div className={styles.projectSpec}>
							{post.metadata.subtitle && (
								<p className={styles.subtitle}>{post.metadata.subtitle}</p>
							)}
							{post.metadata.accessLabel && (
								<span className={styles.accessLabel}>
									{post.metadata.accessLabel}
								</span>
							)}
							{post.metadata.githubUrl && (
								<a
									className={styles.accessLink}
									href={post.metadata.githubUrl}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`${post.metadata.githubLabel ?? 'View Prototype Source (GitHub)'}, opens in a new tab`}>
									{post.metadata.githubLabel ?? 'View Prototype Source (GitHub)'}
									<span aria-hidden="true">↗</span>
								</a>
							)}
						</div>
						{post.metadata.provenanceNote && (
							<p className={styles.provenanceNote}>{post.metadata.provenanceNote}</p>
						)}
					</>
				)}
			</Flex>
			{post.metadata.preview === 'nextjs-portal' ? (
				<NextjsPortalMockup />
			) : post.metadata.images.length > 0 && (
				<SmartImage
					aspectRatio="16 / 9"
					radius="m"
					objectFit="contain"
					transparentBackground
					alt="image"
					src={post.metadata.images[0]}/>
			)}
			<Flex style={{margin: 'auto'}}
				as="article"
				maxWidth="xs" fillWidth
				direction="column">
				<Flex
					gap="12" marginBottom="24"
					alignItems="center">
					{ post.metadata.team && (
						<AvatarGroup
							reverseOrder
							avatars={avatars}
							size="m"/>
					)}
					<Text
						variant="body-default-s"
						onBackground="neutral-weak">
						{formatDate(post.metadata.publishedAt)}
					</Text>
				</Flex>
				<CustomMDX source={post.content} />
			</Flex>
		</Flex>
	)
}