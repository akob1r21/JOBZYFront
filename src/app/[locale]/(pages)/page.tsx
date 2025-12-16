const CategoriesSectionLazy = dynamic(
	() => import('@/widgets/categories-section/categories-section'),
	{
		loading: () => <p>Loading...</p>,
		ssr: true,
	}
)
const CtaSectionLazy = dynamic(
	() => import('@/widgets/cta-section/cta-section'),
	{
		loading: () => <p>Loading...</p>,
		ssr: true,
	}
)
const FeaturesSectionLazy = dynamic(
	() => import('@/widgets/features-section/features-section'),
	{
		loading: () => <p>Loaging...</p>,
		ssr: true,
	}
)
const HeroSectionLazy = dynamic(
	() => import('@/widgets/hero-section/hero-section'),
	{
		loading: () => <p>Loading...</p>,
		ssr: true,
	}
)
import dynamic from 'next/dynamic'
import React from 'react'

export default async function HomePage() {
	return (
		<>
			<HeroSectionLazy />
			<CategoriesSectionLazy />
			<FeaturesSectionLazy />
			<CtaSectionLazy />
		</>
	)
}
