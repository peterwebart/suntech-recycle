# Files removed in the December 2026 redesign

Extracting the release zip over an existing copy of the repository does not delete files. Remove these 55 files (AI-generated images, the recreated R2 logo, fake reviews and the old components, data files and views they belonged to). Applying `suntech-recycle-redesign.patch` with `git apply` removes them automatically.

From the repository root in PowerShell:

```powershell
$files = @(
  'public/images/r2v3-logo-white.png',
  'public/images/r2v3-logo.png',
  'public/images/suntech-chain-of-custody.jpg',
  'public/images/suntech-chain-of-custody.webp',
  'public/images/suntech-data-center-decommissioning.jpg',
  'public/images/suntech-data-center-decommissioning.webp',
  'public/images/suntech-electronics-recycling-facility.jpg',
  'public/images/suntech-electronics-recycling-facility.webp',
  'public/images/suntech-enterprise-industries.jpg',
  'public/images/suntech-enterprise-industries.webp',
  'public/images/suntech-esg-circular-economy.jpg',
  'public/images/suntech-esg-circular-economy.webp',
  'public/images/suntech-free-pickup.jpg',
  'public/images/suntech-free-pickup.webp',
  'public/images/suntech-homepage-hero.jpg',
  'public/images/suntech-homepage-hero.webp',
  'public/images/suntech-itad-solutions.jpg',
  'public/images/suntech-itad-solutions.webp',
  'public/images/suntech-metal-recycling.jpg',
  'public/images/suntech-metal-recycling.webp',
  'public/images/suntech-secure-data-destruction.jpg',
  'public/images/suntech-secure-data-destruction.webp',
  'src/app/(en)/r2v3-certification/page.tsx',
  'src/app/(fr)/fr/certification-r2v3/page.tsx',
  'src/components/RevealObserver.tsx',
  'src/components/reviews/Reviews.tsx',
  'src/components/sections/BusinessValue.tsx',
  'src/components/sections/CertStrip.tsx',
  'src/components/sections/CertTrustPanel.tsx',
  'src/components/sections/ChainOfCustody.tsx',
  'src/components/sections/Community.tsx',
  'src/components/sections/ESG.tsx',
  'src/components/sections/FeatureRow.tsx',
  'src/components/sections/FinalCTA.tsx',
  'src/components/sections/FreePickup.tsx',
  'src/components/sections/Hero.tsx',
  'src/components/sections/Industries.tsx',
  'src/components/sections/Metrics.tsx',
  'src/components/sections/PageCta.tsx',
  'src/components/sections/Pillars.tsx',
  'src/components/sections/ServicesPreview.tsx',
  'src/components/sections/WhyChoose.tsx',
  'src/components/ui/CertBadge.tsx',
  'src/components/ui/Shot.tsx',
  'src/data/businessValue.ts',
  'src/data/certification.ts',
  'src/data/locations.ts',
  'src/data/services.ts',
  'src/i18n/merge.ts',
  'src/views/CertificationView.tsx',
  'src/views/CommunityImpactView.tsx',
  'src/views/LocationDetailView.tsx',
  'src/views/ServiceDetailView.tsx',
  'src/views/ServicesIndexView.tsx',
  'src/views/ThankYouView.tsx'
)
foreach ($f in $files) { if (Test-Path -LiteralPath $f) { Remove-Item -LiteralPath $f } }
# Remove the folders left empty by the deletions
'src/components/sections','src/components/reviews','src/app/(en)/r2v3-certification','src/app/(fr)/fr/certification-r2v3' | ForEach-Object { if ((Test-Path -LiteralPath $_) -and -not (Get-ChildItem -LiteralPath $_ -Recurse -File)) { Remove-Item -LiteralPath $_ -Recurse } }
```

Or with Git (any shell):

```bash
git rm --quiet -- \
  'public/images/r2v3-logo-white.png' \
  'public/images/r2v3-logo.png' \
  'public/images/suntech-chain-of-custody.jpg' \
  'public/images/suntech-chain-of-custody.webp' \
  'public/images/suntech-data-center-decommissioning.jpg' \
  'public/images/suntech-data-center-decommissioning.webp' \
  'public/images/suntech-electronics-recycling-facility.jpg' \
  'public/images/suntech-electronics-recycling-facility.webp' \
  'public/images/suntech-enterprise-industries.jpg' \
  'public/images/suntech-enterprise-industries.webp' \
  'public/images/suntech-esg-circular-economy.jpg' \
  'public/images/suntech-esg-circular-economy.webp' \
  'public/images/suntech-free-pickup.jpg' \
  'public/images/suntech-free-pickup.webp' \
  'public/images/suntech-homepage-hero.jpg' \
  'public/images/suntech-homepage-hero.webp' \
  'public/images/suntech-itad-solutions.jpg' \
  'public/images/suntech-itad-solutions.webp' \
  'public/images/suntech-metal-recycling.jpg' \
  'public/images/suntech-metal-recycling.webp' \
  'public/images/suntech-secure-data-destruction.jpg' \
  'public/images/suntech-secure-data-destruction.webp' \
  'src/app/(en)/r2v3-certification/page.tsx' \
  'src/app/(fr)/fr/certification-r2v3/page.tsx' \
  'src/components/RevealObserver.tsx' \
  'src/components/reviews/Reviews.tsx' \
  'src/components/sections/BusinessValue.tsx' \
  'src/components/sections/CertStrip.tsx' \
  'src/components/sections/CertTrustPanel.tsx' \
  'src/components/sections/ChainOfCustody.tsx' \
  'src/components/sections/Community.tsx' \
  'src/components/sections/ESG.tsx' \
  'src/components/sections/FeatureRow.tsx' \
  'src/components/sections/FinalCTA.tsx' \
  'src/components/sections/FreePickup.tsx' \
  'src/components/sections/Hero.tsx' \
  'src/components/sections/Industries.tsx' \
  'src/components/sections/Metrics.tsx' \
  'src/components/sections/PageCta.tsx' \
  'src/components/sections/Pillars.tsx' \
  'src/components/sections/ServicesPreview.tsx' \
  'src/components/sections/WhyChoose.tsx' \
  'src/components/ui/CertBadge.tsx' \
  'src/components/ui/Shot.tsx' \
  'src/data/businessValue.ts' \
  'src/data/certification.ts' \
  'src/data/locations.ts' \
  'src/data/services.ts' \
  'src/i18n/merge.ts' \
  'src/views/CertificationView.tsx' \
  'src/views/CommunityImpactView.tsx' \
  'src/views/LocationDetailView.tsx' \
  'src/views/ServiceDetailView.tsx' \
  'src/views/ServicesIndexView.tsx' \
  'src/views/ThankYouView.tsx'
```

## List

- `public/images/r2v3-logo-white.png`
- `public/images/r2v3-logo.png`
- `public/images/suntech-chain-of-custody.jpg`
- `public/images/suntech-chain-of-custody.webp`
- `public/images/suntech-data-center-decommissioning.jpg`
- `public/images/suntech-data-center-decommissioning.webp`
- `public/images/suntech-electronics-recycling-facility.jpg`
- `public/images/suntech-electronics-recycling-facility.webp`
- `public/images/suntech-enterprise-industries.jpg`
- `public/images/suntech-enterprise-industries.webp`
- `public/images/suntech-esg-circular-economy.jpg`
- `public/images/suntech-esg-circular-economy.webp`
- `public/images/suntech-free-pickup.jpg`
- `public/images/suntech-free-pickup.webp`
- `public/images/suntech-homepage-hero.jpg`
- `public/images/suntech-homepage-hero.webp`
- `public/images/suntech-itad-solutions.jpg`
- `public/images/suntech-itad-solutions.webp`
- `public/images/suntech-metal-recycling.jpg`
- `public/images/suntech-metal-recycling.webp`
- `public/images/suntech-secure-data-destruction.jpg`
- `public/images/suntech-secure-data-destruction.webp`
- `src/app/(en)/r2v3-certification/page.tsx`
- `src/app/(fr)/fr/certification-r2v3/page.tsx`
- `src/components/RevealObserver.tsx`
- `src/components/reviews/Reviews.tsx`
- `src/components/sections/BusinessValue.tsx`
- `src/components/sections/CertStrip.tsx`
- `src/components/sections/CertTrustPanel.tsx`
- `src/components/sections/ChainOfCustody.tsx`
- `src/components/sections/Community.tsx`
- `src/components/sections/ESG.tsx`
- `src/components/sections/FeatureRow.tsx`
- `src/components/sections/FinalCTA.tsx`
- `src/components/sections/FreePickup.tsx`
- `src/components/sections/Hero.tsx`
- `src/components/sections/Industries.tsx`
- `src/components/sections/Metrics.tsx`
- `src/components/sections/PageCta.tsx`
- `src/components/sections/Pillars.tsx`
- `src/components/sections/ServicesPreview.tsx`
- `src/components/sections/WhyChoose.tsx`
- `src/components/ui/CertBadge.tsx`
- `src/components/ui/Shot.tsx`
- `src/data/businessValue.ts`
- `src/data/certification.ts`
- `src/data/locations.ts`
- `src/data/services.ts`
- `src/i18n/merge.ts`
- `src/views/CertificationView.tsx`
- `src/views/CommunityImpactView.tsx`
- `src/views/LocationDetailView.tsx`
- `src/views/ServiceDetailView.tsx`
- `src/views/ServicesIndexView.tsx`
- `src/views/ThankYouView.tsx`
