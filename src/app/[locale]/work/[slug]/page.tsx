import { notFound } from 'next/navigation'
import { CustomMDX } from '@/components/mdx'
import { formatDate, getPosts } from '@/app/utils'
import { AvatarGroup, Button, Flex, Heading, SmartImage, Text } from '@/once-ui/components'
import { baseURL, renderContent } from '@/app/resources';
import { getLocalePathname, routing } from '@/i18n/routing';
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
					href={getLocalePathname(locale, '/work')}
					prefetch={false}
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
									<svg
										className={styles.githubIcon}
										viewBox="0 0 16 16"
										width="16"
										height="16"
										aria-hidden="true">
										<path
											fill="currentColor"
											d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.33c-2.23.49-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.72 1.21 1.88.86 2.34.66.07-.52.28-.86.51-1.06-1.78-.2-3.64-.89-3.64-3.96 0-.88.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 5.99c.68 0 1.36.09 2 .27 1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.08-1.87 3.76-3.65 3.96.29.25.54.73.54 1.47v2.08c0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
									</svg>
									{post.metadata.githubLabel ?? 'View Prototype Source (GitHub)'}
									<span className={styles.accessArrow} aria-hidden="true">↗</span>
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