import ContentEs from './content-es.mdx'
import ContentEn from './content-en.mdx'
import { postRoute } from '../../postRoute'

const route = postRoute('importance-of-emergency-fund', ContentEs, ContentEn)

export const generateMetadata = route.generateMetadata
export default route.Page
