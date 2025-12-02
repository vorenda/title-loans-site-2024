/* THIS FILE WAS GENERATED AUTOMATICALLY BY PAYLOAD. */
import type { Metadata } from 'next'

import config from '@payload-config'
import { RootPage, generatePageMetadata } from '@payloadcms/next/views'
import { importMap } from '../importMap.js'

type Args = {
  params: Promise<{
    segments: string[]
  }>
  searchParams: Promise<{
    [key: string]: string | string[]
  }>
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  return generatePageMetadata({ config, params: args.params, searchParams: args.searchParams })
}

const Page = async (args: Args) => {
  return RootPage({ config, params: args.params, searchParams: args.searchParams, importMap })
}

export default Page
