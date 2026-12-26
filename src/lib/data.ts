// Everything the page lists comes from the CSV files in /data (see data/README.md).
import menuCsv from '../../data/menu.csv?raw'
import branchesCsv from '../../data/branches.csv?raw'
import socialsCsv from '../../data/socials.csv?raw'
import siteCsv from '../../data/site.csv?raw'
import { parseCsv } from './csv'

import misterBukhariIcon from '../assets/brand/mister-bukhari-icon.png'
import nakhatLogo from '../assets/brand/nakhat-logo.png'

export interface MenuItem {
  id: string
  categoryEn: string
  categoryAr: string
  nameEn: string
  nameAr: string
  descEn: string
  descAr: string
  price: string
  featured: boolean
}

export interface Branch {
  id: string
  brand: string
  nameEn: string
  nameAr: string
  addressEn: string
  addressAr: string
  hoursEn: string
  hoursAr: string
  phone: string
  mapUrl: string
  logo: string
  brandName: { En: string; Ar: string }
}

export interface Social {
  platform: string
  url: string
  label: string
}

const isYes = (v: string) => ['yes', 'true', '1', 'y', 'نعم'].includes(v.toLowerCase())

export const menu: MenuItem[] = parseCsv(menuCsv)
  .filter((r) => r.id && (r.nameEn || r.nameAr))
  .map((r) => ({
    id: r.id,
    categoryEn: r.categoryEn || 'Other',
    categoryAr: r.categoryAr || r.categoryEn || 'أخرى',
    nameEn: r.nameEn || r.nameAr,
    nameAr: r.nameAr || r.nameEn,
    descEn: r.descEn,
    descAr: r.descAr,
    price: r.price,
    featured: isYes(r.featured ?? ''),
  }))

interface Brand {
  keys: string[]
  logo: string
  name: { En: string; Ar: string }
}

// The `brand` column of branches.csv may hold any of these keys.
const brands: Brand[] = [
  {
    keys: ['مستر بخاري', 'mister-bukhari', 'mister bukhari'],
    logo: misterBukhariIcon,
    name: { En: 'Mister Bukhari', Ar: 'مستر بخاري' },
  },
  {
    keys: ['نكهة الشواية', 'nakhat-shawaya', 'nakhat shawaya'],
    logo: nakhatLogo,
    name: { En: 'Nakhat Shawaya Bukhari', Ar: 'نكهة الشواية البخاري' },
  },
  {
    // No Al-Hamra logo file yet: add one to src/assets/brand and point `logo` at it.
    keys: ['الحمراء البخاري', 'al-hamra', 'al hamra'],
    logo: misterBukhariIcon,
    name: { En: 'Al-Hamra Bukhari', Ar: 'الحمراء البخاري' },
  },
]

const findBrand = (key: string): Brand =>
  brands.find((b) => b.keys.includes(key.trim().toLowerCase())) ?? brands[0]

export const branches: Branch[] = parseCsv(branchesCsv)
  .filter((r) => r.nameEn || r.nameAr)
  .map((r, i) => {
    const brand = findBrand(r.brand ?? '')
    return {
      id: r.id || `branch-${i + 1}`,
      brand: r.brand,
      nameEn: r.nameEn || r.nameAr,
      nameAr: r.nameAr || r.nameEn,
      addressEn: r.addressEn,
      addressAr: r.addressAr,
      hoursEn: r.hoursEn,
      hoursAr: r.hoursAr,
      phone: r.phone,
      mapUrl: r.mapUrl,
      logo: brand.logo,
      brandName: brand.name,
    }
  })

export const socials: Social[] = parseCsv(socialsCsv)
  .filter((r) => r.platform && r.url)
  .map((r) => ({
    platform: r.platform.toLowerCase(),
    url: r.url,
    label: r.label || r.platform,
  }))

export const site: Record<string, string> = Object.fromEntries(
  parseCsv(siteCsv).map((r) => [r.key, r.value]),
)

// Photos are matched by file name: photos/menu/<dish id>.jpg, photos/hero.jpg, photos/story.jpg
const photoFiles = import.meta.glob<string>('../assets/photos/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const photos = new Map(
  Object.entries(photoFiles).map(([path, url]) => [
    path.replace(/^.*\/photos\//, '').replace(/\.[^.]+$/, ''),
    url,
  ]),
)

/** `photo('hero')`, `photo('menu/main-1')` - undefined until the file exists. */
export const photo = (name: string): string | undefined => photos.get(name)
