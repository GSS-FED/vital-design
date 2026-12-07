import type { Metadata } from 'next';
import {
  DocsContentPage,
  metadataFor,
  staticParamsFor,
} from '~/lib/docs-page';

export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  return <DocsContentPage locale="en" slug={slug} />;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return staticParamsFor('en');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return metadataFor('en', slug);
}
