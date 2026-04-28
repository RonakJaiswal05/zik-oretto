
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

interface _GlobalComponents {
  AboutContact: typeof import("../../components/AboutContact.vue")['default']
  AboutCraft: typeof import("../../components/AboutCraft.vue")['default']
  AboutFinalBanner: typeof import("../../components/AboutFinalBanner.vue")['default']
  AboutFounderQuote: typeof import("../../components/AboutFounderQuote.vue")['default']
  AboutHero: typeof import("../../components/AboutHero.vue")['default']
  AboutLearnMore: typeof import("../../components/AboutLearnMore.vue")['default']
  AboutMission: typeof import("../../components/AboutMission.vue")['default']
  AboutPerspective: typeof import("../../components/AboutPerspective.vue")['default']
  AboutProcess: typeof import("../../components/AboutProcess.vue")['default']
  AboutQuote: typeof import("../../components/AboutQuote.vue")['default']
  AboutValues: typeof import("../../components/AboutValues.vue")['default']
  AppPreloader: typeof import("../../components/AppPreloader.vue")['default']
  ClothingBrandStatement: typeof import("../../components/ClothingBrandStatement.vue")['default']
  ClothingCTA: typeof import("../../components/ClothingCTA.vue")['default']
  ClothingCollection: typeof import("../../components/ClothingCollection.vue")['default']
  ClothingEditorial: typeof import("../../components/ClothingEditorial.vue")['default']
  ClothingGenderSplit: typeof import("../../components/ClothingGenderSplit.vue")['default']
  ClothingHero: typeof import("../../components/ClothingHero.vue")['default']
  ClothingInspiration: typeof import("../../components/ClothingInspiration.vue")['default']
  ClothingPortfolioHero: typeof import("../../components/ClothingPortfolioHero.vue")['default']
  ClothingScrollStatement: typeof import("../../components/ClothingScrollStatement.vue")['default']
  ClothingTagline: typeof import("../../components/ClothingTagline.vue")['default']
  ContactHero: typeof import("../../components/ContactHero.vue")['default']
  ContactMain: typeof import("../../components/ContactMain.vue")['default']
  EditorialCards: typeof import("../../components/EditorialCards.vue")['default']
  EditorialPhotos: typeof import("../../components/EditorialPhotos.vue")['default']
  ExperienceDetailHero: typeof import("../../components/ExperienceDetailHero.vue")['default']
  ExperienceDetailProducts: typeof import("../../components/ExperienceDetailProducts.vue")['default']
  ExperienceHero: typeof import("../../components/ExperienceHero.vue")['default']
  FeatureBanner: typeof import("../../components/FeatureBanner.vue")['default']
  FurnitureBrandStatement: typeof import("../../components/FurnitureBrandStatement.vue")['default']
  FurnitureCTA: typeof import("../../components/FurnitureCTA.vue")['default']
  FurnitureCategories: typeof import("../../components/FurnitureCategories.vue")['default']
  FurnitureCollection: typeof import("../../components/FurnitureCollection.vue")['default']
  FurnitureDetailCTA: typeof import("../../components/FurnitureDetailCTA.vue")['default']
  FurnitureDetailCraft: typeof import("../../components/FurnitureDetailCraft.vue")['default']
  FurnitureDetailGallery: typeof import("../../components/FurnitureDetailGallery.vue")['default']
  FurnitureDetailHero: typeof import("../../components/FurnitureDetailHero.vue")['default']
  FurnitureDetailPhotoGallery: typeof import("../../components/FurnitureDetailPhotoGallery.vue")['default']
  FurnitureDetailProduct: typeof import("../../components/FurnitureDetailProduct.vue")['default']
  FurnitureDetailRelated: typeof import("../../components/FurnitureDetailRelated.vue")['default']
  FurnitureDetailSecondary: typeof import("../../components/FurnitureDetailSecondary.vue")['default']
  FurnitureDetailSpecs: typeof import("../../components/FurnitureDetailSpecs.vue")['default']
  FurnitureDetailTagline: typeof import("../../components/FurnitureDetailTagline.vue")['default']
  FurnitureFeatureBanner: typeof import("../../components/FurnitureFeatureBanner.vue")['default']
  FurnitureFeaturedProjects: typeof import("../../components/FurnitureFeaturedProjects.vue")['default']
  FurnitureHero: typeof import("../../components/FurnitureHero.vue")['default']
  FurnitureInspiration: typeof import("../../components/FurnitureInspiration.vue")['default']
  FurniturePortfolioBanner: typeof import("../../components/FurniturePortfolioBanner.vue")['default']
  FurniturePortfolioCTA: typeof import("../../components/FurniturePortfolioCTA.vue")['default']
  FurniturePortfolioHero: typeof import("../../components/FurniturePortfolioHero.vue")['default']
  FurnitureProductGrid: typeof import("../../components/FurnitureProductGrid.vue")['default']
  FurnitureTagline: typeof import("../../components/FurnitureTagline.vue")['default']
  HeroSection: typeof import("../../components/HeroSection.vue")['default']
  OrettoLogo: typeof import("../../components/OrettoLogo.vue")['default']
  PhilosophyQuote: typeof import("../../components/PhilosophyQuote.vue")['default']
  PhilosophySection: typeof import("../../components/PhilosophySection.vue")['default']
  PortfolioSection: typeof import("../../components/PortfolioSection.vue")['default']
  TheFooter: typeof import("../../components/TheFooter.vue")['default']
  TheNavbar: typeof import("../../components/TheNavbar.vue")['default']
  NuxtWelcome: typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']
  NuxtLayout: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
  NuxtErrorBoundary: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
  ClientOnly: typeof import("../../node_modules/nuxt/dist/app/components/client-only")['default']
  DevOnly: typeof import("../../node_modules/nuxt/dist/app/components/dev-only")['default']
  ServerPlaceholder: typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']
  NuxtLink: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link")['default']
  NuxtLoadingIndicator: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
  NuxtTime: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
  NuxtRouteAnnouncer: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
  NuxtImg: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
  NuxtPicture: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
  NuxtPage: typeof import("../../node_modules/nuxt/dist/pages/runtime/page")['default']
  NoScript: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['NoScript']
  Link: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Link']
  Base: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Base']
  Title: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Title']
  Meta: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Meta']
  Style: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Style']
  Head: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Head']
  Html: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Html']
  Body: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Body']
  NuxtIsland: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-island")['default']
  LazyAboutContact: LazyComponent<typeof import("../../components/AboutContact.vue")['default']>
  LazyAboutCraft: LazyComponent<typeof import("../../components/AboutCraft.vue")['default']>
  LazyAboutFinalBanner: LazyComponent<typeof import("../../components/AboutFinalBanner.vue")['default']>
  LazyAboutFounderQuote: LazyComponent<typeof import("../../components/AboutFounderQuote.vue")['default']>
  LazyAboutHero: LazyComponent<typeof import("../../components/AboutHero.vue")['default']>
  LazyAboutLearnMore: LazyComponent<typeof import("../../components/AboutLearnMore.vue")['default']>
  LazyAboutMission: LazyComponent<typeof import("../../components/AboutMission.vue")['default']>
  LazyAboutPerspective: LazyComponent<typeof import("../../components/AboutPerspective.vue")['default']>
  LazyAboutProcess: LazyComponent<typeof import("../../components/AboutProcess.vue")['default']>
  LazyAboutQuote: LazyComponent<typeof import("../../components/AboutQuote.vue")['default']>
  LazyAboutValues: LazyComponent<typeof import("../../components/AboutValues.vue")['default']>
  LazyAppPreloader: LazyComponent<typeof import("../../components/AppPreloader.vue")['default']>
  LazyClothingBrandStatement: LazyComponent<typeof import("../../components/ClothingBrandStatement.vue")['default']>
  LazyClothingCTA: LazyComponent<typeof import("../../components/ClothingCTA.vue")['default']>
  LazyClothingCollection: LazyComponent<typeof import("../../components/ClothingCollection.vue")['default']>
  LazyClothingEditorial: LazyComponent<typeof import("../../components/ClothingEditorial.vue")['default']>
  LazyClothingGenderSplit: LazyComponent<typeof import("../../components/ClothingGenderSplit.vue")['default']>
  LazyClothingHero: LazyComponent<typeof import("../../components/ClothingHero.vue")['default']>
  LazyClothingInspiration: LazyComponent<typeof import("../../components/ClothingInspiration.vue")['default']>
  LazyClothingPortfolioHero: LazyComponent<typeof import("../../components/ClothingPortfolioHero.vue")['default']>
  LazyClothingScrollStatement: LazyComponent<typeof import("../../components/ClothingScrollStatement.vue")['default']>
  LazyClothingTagline: LazyComponent<typeof import("../../components/ClothingTagline.vue")['default']>
  LazyContactHero: LazyComponent<typeof import("../../components/ContactHero.vue")['default']>
  LazyContactMain: LazyComponent<typeof import("../../components/ContactMain.vue")['default']>
  LazyEditorialCards: LazyComponent<typeof import("../../components/EditorialCards.vue")['default']>
  LazyEditorialPhotos: LazyComponent<typeof import("../../components/EditorialPhotos.vue")['default']>
  LazyExperienceDetailHero: LazyComponent<typeof import("../../components/ExperienceDetailHero.vue")['default']>
  LazyExperienceDetailProducts: LazyComponent<typeof import("../../components/ExperienceDetailProducts.vue")['default']>
  LazyExperienceHero: LazyComponent<typeof import("../../components/ExperienceHero.vue")['default']>
  LazyFeatureBanner: LazyComponent<typeof import("../../components/FeatureBanner.vue")['default']>
  LazyFurnitureBrandStatement: LazyComponent<typeof import("../../components/FurnitureBrandStatement.vue")['default']>
  LazyFurnitureCTA: LazyComponent<typeof import("../../components/FurnitureCTA.vue")['default']>
  LazyFurnitureCategories: LazyComponent<typeof import("../../components/FurnitureCategories.vue")['default']>
  LazyFurnitureCollection: LazyComponent<typeof import("../../components/FurnitureCollection.vue")['default']>
  LazyFurnitureDetailCTA: LazyComponent<typeof import("../../components/FurnitureDetailCTA.vue")['default']>
  LazyFurnitureDetailCraft: LazyComponent<typeof import("../../components/FurnitureDetailCraft.vue")['default']>
  LazyFurnitureDetailGallery: LazyComponent<typeof import("../../components/FurnitureDetailGallery.vue")['default']>
  LazyFurnitureDetailHero: LazyComponent<typeof import("../../components/FurnitureDetailHero.vue")['default']>
  LazyFurnitureDetailPhotoGallery: LazyComponent<typeof import("../../components/FurnitureDetailPhotoGallery.vue")['default']>
  LazyFurnitureDetailProduct: LazyComponent<typeof import("../../components/FurnitureDetailProduct.vue")['default']>
  LazyFurnitureDetailRelated: LazyComponent<typeof import("../../components/FurnitureDetailRelated.vue")['default']>
  LazyFurnitureDetailSecondary: LazyComponent<typeof import("../../components/FurnitureDetailSecondary.vue")['default']>
  LazyFurnitureDetailSpecs: LazyComponent<typeof import("../../components/FurnitureDetailSpecs.vue")['default']>
  LazyFurnitureDetailTagline: LazyComponent<typeof import("../../components/FurnitureDetailTagline.vue")['default']>
  LazyFurnitureFeatureBanner: LazyComponent<typeof import("../../components/FurnitureFeatureBanner.vue")['default']>
  LazyFurnitureFeaturedProjects: LazyComponent<typeof import("../../components/FurnitureFeaturedProjects.vue")['default']>
  LazyFurnitureHero: LazyComponent<typeof import("../../components/FurnitureHero.vue")['default']>
  LazyFurnitureInspiration: LazyComponent<typeof import("../../components/FurnitureInspiration.vue")['default']>
  LazyFurniturePortfolioBanner: LazyComponent<typeof import("../../components/FurniturePortfolioBanner.vue")['default']>
  LazyFurniturePortfolioCTA: LazyComponent<typeof import("../../components/FurniturePortfolioCTA.vue")['default']>
  LazyFurniturePortfolioHero: LazyComponent<typeof import("../../components/FurniturePortfolioHero.vue")['default']>
  LazyFurnitureProductGrid: LazyComponent<typeof import("../../components/FurnitureProductGrid.vue")['default']>
  LazyFurnitureTagline: LazyComponent<typeof import("../../components/FurnitureTagline.vue")['default']>
  LazyHeroSection: LazyComponent<typeof import("../../components/HeroSection.vue")['default']>
  LazyOrettoLogo: LazyComponent<typeof import("../../components/OrettoLogo.vue")['default']>
  LazyPhilosophyQuote: LazyComponent<typeof import("../../components/PhilosophyQuote.vue")['default']>
  LazyPhilosophySection: LazyComponent<typeof import("../../components/PhilosophySection.vue")['default']>
  LazyPortfolioSection: LazyComponent<typeof import("../../components/PortfolioSection.vue")['default']>
  LazyTheFooter: LazyComponent<typeof import("../../components/TheFooter.vue")['default']>
  LazyTheNavbar: LazyComponent<typeof import("../../components/TheNavbar.vue")['default']>
  LazyNuxtWelcome: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
  LazyNuxtLayout: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
  LazyNuxtErrorBoundary: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
  LazyClientOnly: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/client-only")['default']>
  LazyDevOnly: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/dev-only")['default']>
  LazyServerPlaceholder: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
  LazyNuxtLink: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
  LazyNuxtLoadingIndicator: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
  LazyNuxtTime: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
  LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
  LazyNuxtImg: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
  LazyNuxtPicture: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
  LazyNuxtPage: LazyComponent<typeof import("../../node_modules/nuxt/dist/pages/runtime/page")['default']>
  LazyNoScript: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
  LazyLink: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Link']>
  LazyBase: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Base']>
  LazyTitle: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Title']>
  LazyMeta: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Meta']>
  LazyStyle: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Style']>
  LazyHead: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Head']>
  LazyHtml: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Html']>
  LazyBody: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Body']>
  LazyNuxtIsland: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-island")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
