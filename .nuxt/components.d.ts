
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T


export const AboutContact: typeof import("../components/AboutContact.vue")['default']
export const AboutCraft: typeof import("../components/AboutCraft.vue")['default']
export const AboutFinalBanner: typeof import("../components/AboutFinalBanner.vue")['default']
export const AboutFounderQuote: typeof import("../components/AboutFounderQuote.vue")['default']
export const AboutHero: typeof import("../components/AboutHero.vue")['default']
export const AboutLearnMore: typeof import("../components/AboutLearnMore.vue")['default']
export const AboutMission: typeof import("../components/AboutMission.vue")['default']
export const AboutPerspective: typeof import("../components/AboutPerspective.vue")['default']
export const AboutProcess: typeof import("../components/AboutProcess.vue")['default']
export const AboutQuote: typeof import("../components/AboutQuote.vue")['default']
export const AboutValues: typeof import("../components/AboutValues.vue")['default']
export const AppPreloader: typeof import("../components/AppPreloader.vue")['default']
export const ClothingBrandStatement: typeof import("../components/ClothingBrandStatement.vue")['default']
export const ClothingCTA: typeof import("../components/ClothingCTA.vue")['default']
export const ClothingCollection: typeof import("../components/ClothingCollection.vue")['default']
export const ClothingEditorial: typeof import("../components/ClothingEditorial.vue")['default']
export const ClothingGenderSplit: typeof import("../components/ClothingGenderSplit.vue")['default']
export const ClothingHero: typeof import("../components/ClothingHero.vue")['default']
export const ClothingInspiration: typeof import("../components/ClothingInspiration.vue")['default']
export const ClothingPortfolioHero: typeof import("../components/ClothingPortfolioHero.vue")['default']
export const ClothingScrollStatement: typeof import("../components/ClothingScrollStatement.vue")['default']
export const ClothingTagline: typeof import("../components/ClothingTagline.vue")['default']
export const ContactHero: typeof import("../components/ContactHero.vue")['default']
export const ContactMain: typeof import("../components/ContactMain.vue")['default']
export const EditorialCards: typeof import("../components/EditorialCards.vue")['default']
export const EditorialPhotos: typeof import("../components/EditorialPhotos.vue")['default']
export const ExperienceDetailHero: typeof import("../components/ExperienceDetailHero.vue")['default']
export const ExperienceDetailProducts: typeof import("../components/ExperienceDetailProducts.vue")['default']
export const ExperienceHero: typeof import("../components/ExperienceHero.vue")['default']
export const FeatureBanner: typeof import("../components/FeatureBanner.vue")['default']
export const FurnitureBrandStatement: typeof import("../components/FurnitureBrandStatement.vue")['default']
export const FurnitureCTA: typeof import("../components/FurnitureCTA.vue")['default']
export const FurnitureCategories: typeof import("../components/FurnitureCategories.vue")['default']
export const FurnitureCollection: typeof import("../components/FurnitureCollection.vue")['default']
export const FurnitureDetailCTA: typeof import("../components/FurnitureDetailCTA.vue")['default']
export const FurnitureDetailCraft: typeof import("../components/FurnitureDetailCraft.vue")['default']
export const FurnitureDetailGallery: typeof import("../components/FurnitureDetailGallery.vue")['default']
export const FurnitureDetailHero: typeof import("../components/FurnitureDetailHero.vue")['default']
export const FurnitureDetailPhotoGallery: typeof import("../components/FurnitureDetailPhotoGallery.vue")['default']
export const FurnitureDetailProduct: typeof import("../components/FurnitureDetailProduct.vue")['default']
export const FurnitureDetailRelated: typeof import("../components/FurnitureDetailRelated.vue")['default']
export const FurnitureDetailSecondary: typeof import("../components/FurnitureDetailSecondary.vue")['default']
export const FurnitureDetailSpecs: typeof import("../components/FurnitureDetailSpecs.vue")['default']
export const FurnitureDetailTagline: typeof import("../components/FurnitureDetailTagline.vue")['default']
export const FurnitureFeatureBanner: typeof import("../components/FurnitureFeatureBanner.vue")['default']
export const FurnitureFeaturedProjects: typeof import("../components/FurnitureFeaturedProjects.vue")['default']
export const FurnitureHero: typeof import("../components/FurnitureHero.vue")['default']
export const FurnitureInspiration: typeof import("../components/FurnitureInspiration.vue")['default']
export const FurniturePortfolioBanner: typeof import("../components/FurniturePortfolioBanner.vue")['default']
export const FurniturePortfolioCTA: typeof import("../components/FurniturePortfolioCTA.vue")['default']
export const FurniturePortfolioHero: typeof import("../components/FurniturePortfolioHero.vue")['default']
export const FurnitureProductGrid: typeof import("../components/FurnitureProductGrid.vue")['default']
export const FurnitureTagline: typeof import("../components/FurnitureTagline.vue")['default']
export const HeroSection: typeof import("../components/HeroSection.vue")['default']
export const OrettoLogo: typeof import("../components/OrettoLogo.vue")['default']
export const PhilosophyQuote: typeof import("../components/PhilosophyQuote.vue")['default']
export const PhilosophySection: typeof import("../components/PhilosophySection.vue")['default']
export const PortfolioSection: typeof import("../components/PortfolioSection.vue")['default']
export const TheFooter: typeof import("../components/TheFooter.vue")['default']
export const TheNavbar: typeof import("../components/TheNavbar.vue")['default']
export const NuxtWelcome: typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']
export const NuxtLayout: typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
export const NuxtErrorBoundary: typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
export const ClientOnly: typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']
export const DevOnly: typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const NuxtLink: typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']
export const NuxtLoadingIndicator: typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
export const NuxtTime: typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
export const NuxtImg: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
export const NuxtPicture: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
export const NuxtPage: typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']
export const NuxtIsland: typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const LazyAboutContact: LazyComponent<typeof import("../components/AboutContact.vue")['default']>
export const LazyAboutCraft: LazyComponent<typeof import("../components/AboutCraft.vue")['default']>
export const LazyAboutFinalBanner: LazyComponent<typeof import("../components/AboutFinalBanner.vue")['default']>
export const LazyAboutFounderQuote: LazyComponent<typeof import("../components/AboutFounderQuote.vue")['default']>
export const LazyAboutHero: LazyComponent<typeof import("../components/AboutHero.vue")['default']>
export const LazyAboutLearnMore: LazyComponent<typeof import("../components/AboutLearnMore.vue")['default']>
export const LazyAboutMission: LazyComponent<typeof import("../components/AboutMission.vue")['default']>
export const LazyAboutPerspective: LazyComponent<typeof import("../components/AboutPerspective.vue")['default']>
export const LazyAboutProcess: LazyComponent<typeof import("../components/AboutProcess.vue")['default']>
export const LazyAboutQuote: LazyComponent<typeof import("../components/AboutQuote.vue")['default']>
export const LazyAboutValues: LazyComponent<typeof import("../components/AboutValues.vue")['default']>
export const LazyAppPreloader: LazyComponent<typeof import("../components/AppPreloader.vue")['default']>
export const LazyClothingBrandStatement: LazyComponent<typeof import("../components/ClothingBrandStatement.vue")['default']>
export const LazyClothingCTA: LazyComponent<typeof import("../components/ClothingCTA.vue")['default']>
export const LazyClothingCollection: LazyComponent<typeof import("../components/ClothingCollection.vue")['default']>
export const LazyClothingEditorial: LazyComponent<typeof import("../components/ClothingEditorial.vue")['default']>
export const LazyClothingGenderSplit: LazyComponent<typeof import("../components/ClothingGenderSplit.vue")['default']>
export const LazyClothingHero: LazyComponent<typeof import("../components/ClothingHero.vue")['default']>
export const LazyClothingInspiration: LazyComponent<typeof import("../components/ClothingInspiration.vue")['default']>
export const LazyClothingPortfolioHero: LazyComponent<typeof import("../components/ClothingPortfolioHero.vue")['default']>
export const LazyClothingScrollStatement: LazyComponent<typeof import("../components/ClothingScrollStatement.vue")['default']>
export const LazyClothingTagline: LazyComponent<typeof import("../components/ClothingTagline.vue")['default']>
export const LazyContactHero: LazyComponent<typeof import("../components/ContactHero.vue")['default']>
export const LazyContactMain: LazyComponent<typeof import("../components/ContactMain.vue")['default']>
export const LazyEditorialCards: LazyComponent<typeof import("../components/EditorialCards.vue")['default']>
export const LazyEditorialPhotos: LazyComponent<typeof import("../components/EditorialPhotos.vue")['default']>
export const LazyExperienceDetailHero: LazyComponent<typeof import("../components/ExperienceDetailHero.vue")['default']>
export const LazyExperienceDetailProducts: LazyComponent<typeof import("../components/ExperienceDetailProducts.vue")['default']>
export const LazyExperienceHero: LazyComponent<typeof import("../components/ExperienceHero.vue")['default']>
export const LazyFeatureBanner: LazyComponent<typeof import("../components/FeatureBanner.vue")['default']>
export const LazyFurnitureBrandStatement: LazyComponent<typeof import("../components/FurnitureBrandStatement.vue")['default']>
export const LazyFurnitureCTA: LazyComponent<typeof import("../components/FurnitureCTA.vue")['default']>
export const LazyFurnitureCategories: LazyComponent<typeof import("../components/FurnitureCategories.vue")['default']>
export const LazyFurnitureCollection: LazyComponent<typeof import("../components/FurnitureCollection.vue")['default']>
export const LazyFurnitureDetailCTA: LazyComponent<typeof import("../components/FurnitureDetailCTA.vue")['default']>
export const LazyFurnitureDetailCraft: LazyComponent<typeof import("../components/FurnitureDetailCraft.vue")['default']>
export const LazyFurnitureDetailGallery: LazyComponent<typeof import("../components/FurnitureDetailGallery.vue")['default']>
export const LazyFurnitureDetailHero: LazyComponent<typeof import("../components/FurnitureDetailHero.vue")['default']>
export const LazyFurnitureDetailPhotoGallery: LazyComponent<typeof import("../components/FurnitureDetailPhotoGallery.vue")['default']>
export const LazyFurnitureDetailProduct: LazyComponent<typeof import("../components/FurnitureDetailProduct.vue")['default']>
export const LazyFurnitureDetailRelated: LazyComponent<typeof import("../components/FurnitureDetailRelated.vue")['default']>
export const LazyFurnitureDetailSecondary: LazyComponent<typeof import("../components/FurnitureDetailSecondary.vue")['default']>
export const LazyFurnitureDetailSpecs: LazyComponent<typeof import("../components/FurnitureDetailSpecs.vue")['default']>
export const LazyFurnitureDetailTagline: LazyComponent<typeof import("../components/FurnitureDetailTagline.vue")['default']>
export const LazyFurnitureFeatureBanner: LazyComponent<typeof import("../components/FurnitureFeatureBanner.vue")['default']>
export const LazyFurnitureFeaturedProjects: LazyComponent<typeof import("../components/FurnitureFeaturedProjects.vue")['default']>
export const LazyFurnitureHero: LazyComponent<typeof import("../components/FurnitureHero.vue")['default']>
export const LazyFurnitureInspiration: LazyComponent<typeof import("../components/FurnitureInspiration.vue")['default']>
export const LazyFurniturePortfolioBanner: LazyComponent<typeof import("../components/FurniturePortfolioBanner.vue")['default']>
export const LazyFurniturePortfolioCTA: LazyComponent<typeof import("../components/FurniturePortfolioCTA.vue")['default']>
export const LazyFurniturePortfolioHero: LazyComponent<typeof import("../components/FurniturePortfolioHero.vue")['default']>
export const LazyFurnitureProductGrid: LazyComponent<typeof import("../components/FurnitureProductGrid.vue")['default']>
export const LazyFurnitureTagline: LazyComponent<typeof import("../components/FurnitureTagline.vue")['default']>
export const LazyHeroSection: LazyComponent<typeof import("../components/HeroSection.vue")['default']>
export const LazyOrettoLogo: LazyComponent<typeof import("../components/OrettoLogo.vue")['default']>
export const LazyPhilosophyQuote: LazyComponent<typeof import("../components/PhilosophyQuote.vue")['default']>
export const LazyPhilosophySection: LazyComponent<typeof import("../components/PhilosophySection.vue")['default']>
export const LazyPortfolioSection: LazyComponent<typeof import("../components/PortfolioSection.vue")['default']>
export const LazyTheFooter: LazyComponent<typeof import("../components/TheFooter.vue")['default']>
export const LazyTheNavbar: LazyComponent<typeof import("../components/TheNavbar.vue")['default']>
export const LazyNuxtWelcome: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
export const LazyNuxtLayout: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
export const LazyClientOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']>
export const LazyDevOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
export const LazyNuxtLink: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
export const LazyNuxtTime: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
export const LazyNuxtPicture: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
export const LazyNuxtPage: LazyComponent<typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']>
export const LazyNuxtIsland: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']>

export const componentNames: string[]
