const publicImages = new Set(Object.keys(import.meta.glob('/public/images/**/*.webp')))

export function publicImage(path) {
  return publicImages.has(`/public/images/${path}`)
    ? `${import.meta.env.BASE_URL}images/${path}`
    : undefined
}
