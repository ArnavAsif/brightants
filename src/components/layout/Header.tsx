import { getCmsPageState } from '@/lib/cms-content'
import HeaderClient from './HeaderClient'

export default async function Header() {
  const globalCms = await getCmsPageState('global')
  return <HeaderClient cms={globalCms.values} />
}
