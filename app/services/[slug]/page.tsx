import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "../../../src/screens/ServiceDetail";
import { serviceMap, services } from "../../../src/data/services";
import { site } from "../../../src/data/site";

type ServicePageParams = {
  slug: string;
};

type ServicePageProps = {
  params: Promise<ServicePageParams>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceMap[slug];
  if (!service) {
    return {
      title: site.officialName,
      description: "行政書士法人みなと綜合法務事務所の取扱業務ページです。",
    };
  }

  return {
    title: `${service.title}｜${site.officialName}`,
    description: service.lead,
  };
}

export default async function Page({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = serviceMap[slug];
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
