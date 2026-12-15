import { requestJson } from './apiClient.js'

function mapTransformationCase(item) {
  return {
    id: item.id,
    title: item.title,
    category: item.category,
    beforeImage: item.before_image,
    afterImage: item.after_image,
    beforeLabel: item.before_label,
    afterLabel: item.after_label,
  }
}

export async function getTransformationCases(category) {
  let path = '/transformation-cases'

  if (category && category !== 'All Designs') {
    const params = new URLSearchParams({ category })
    path = `${path}?${params.toString()}`
  }

  const data = await requestJson(path)

  if (!Array.isArray(data.items)) {
    throw new TypeError('The transformation cases response is invalid.')
  }

  return data.items.map(mapTransformationCase)
}
