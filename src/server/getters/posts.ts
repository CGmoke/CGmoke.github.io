import type { MarkdownInstance } from 'astro'

interface Article {
  title: string
  date: string
  image?: string[] | string
  description?: string[] | string
  tags?: string[]
  minutesRead: { minutes: number }
}

const first = (value?: string[] | string) => Array.isArray(value) ? value[0] : value
const directoryUrl = (url: string) => url.endsWith('/') ? url : `${url}/`

function topic(tags: string[]) {
  const keywords = tags.join(' ')
  if (/opencv|yolo|label-studio/i.test(keywords)) return '计算机视觉'
  if (/ROS|机器人|robot|具身智能/i.test(keywords)) return '机器人'
  return '开发实践'
}

export async function getPosts() {
  const files = import.meta.glob<MarkdownInstance<Article>>('../../pages/{coding,blog,reship}/*.md')
  const articles = await Promise.all(Object.values(files).map(load => load()))
  return articles.map(({frontmatter, url}) => {
    const tags = frontmatter.tags ?? []
    return {
      url: directoryUrl(url!), title: frontmatter.title, tags, topic: topic(tags),
      date: new Date(frontmatter.date).toISOString().slice(0,10),
      cover: first(frontmatter.image) || '/cover/ogImage.jpg',
      description: first(frontmatter.description) ?? '',
      minutes: Math.ceil(frontmatter.minutesRead.minutes),
    }
  }).sort((left, right) => right.date.localeCompare(left.date))
}
