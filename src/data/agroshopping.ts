export const COMPANY = {
  name: 'Agroshopping',
  slogan: 'O Shopping do seu pet.',
  city: 'Engenheiro Coelho',
  state: 'SP',
  addressLine1: 'Rua Minas Gerais, 153',
  neighborhood: 'Jardim do Sol',
  cityState: 'Engenheiro Coelho - SP',
  zipCode: 'CEP 13165-000',
  instagramUrl: 'https://www.instagram.com/agroshopping.engenheirocoelho/',
  instagramHandle: '@agroshopping.engenheirocoelho',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Agroshopping+Rua+Minas+Gerais+153+Engenheiro+Coelho+SP',
  newneoUrl: 'https://newneo.com.br/',
} as const;

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Nossa loja', href: '#nossa-loja' },
  { label: 'Localização', href: '#localizacao' },
] as const;

export interface ProductCategory {
  id: string;
  title: string;
  description: string;
  detail: string;
}

// Categorias estritamente confirmadas pelo briefing e pela fachada/interior reais da loja
export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'racoes',
    title: 'Rações e alimentação animal',
    description:
      'Nutrição para o dia a dia de cães, gatos e outros animais, com opções organizadas para diferentes portes e rotinas.',
    detail: 'Nutrição diária',
  },
  {
    id: 'acessorios',
    title: 'Acessórios para pets',
    description:
      'Guias, coleiras, comedouros, casinhas, caixas de transporte e itens essenciais para conforto e passeio.',
    detail: 'Cães, gatos e aves',
  },
  {
    id: 'medicamentos',
    title: 'Cuidados e medicamentos',
    description:
      'Linha dedicada à prevenção, higiene e bem-estar animal, com atendimento próximo no balcão da loja.',
    detail: 'Saúde e bem-estar',
  },
  {
    id: 'agro',
    title: 'Produtos agrícolas e agropecuários',
    description:
      'Soluções práticas para chácara, jardim e rotina rural, mantendo viva a tradição agropecuária de Engenheiro Coelho.',
    detail: 'Campo e jardim',
  },
  {
    id: 'pesca',
    title: 'Artigos para pesca',
    description:
      'Equipamentos e acessórios selecionados para quem aproveita os momentos ao ar livre na região.',
    detail: 'Lazer ao ar livre',
  },
];

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

// Fotografias reais do estabelecimento em resolução nativa preservada
export const STORE_GALLERY: GalleryPhoto[] = [
  {
    src: '/media/loja/fachada-dia.webp',
    alt: 'Fachada principal da Agroshopping na Rua Minas Gerais, 153 em Engenheiro Coelho',
    caption: 'Fachada na Rua Minas Gerais, 153',
    width: 294,
    height: 220,
  },
  {
    src: '/media/loja/corredor-racoes.webp',
    alt: 'Corredor interno da Agroshopping com prateleiras de rações organizadas',
    caption: 'Corredor de rações e nutrição animal',
    width: 228,
    height: 163,
  },
  {
    src: '/media/loja/acessorios-pet.webp',
    alt: 'Setor de acessórios pet com guias, coleiras, gaiolas e caixas de transporte',
    caption: 'Acessórios, guias e caixas de transporte',
    width: 228,
    height: 163,
  },
  {
    src: '/media/loja/entrada-153.webp',
    alt: 'Entrada da Agroshopping número 153 com expositores de produtos',
    caption: 'Entrada principal no Jardim do Sol',
    width: 294,
    height: 220,
  },
  {
    src: '/media/loja/interior-agro.webp',
    alt: 'Interior amplo da Agroshopping com corredores de produtos agropecuários e pesca',
    caption: 'Setor agropecuário e artigos para pesca',
    width: 228,
    height: 163,
  },
  {
    src: '/media/loja/fachada-noite.webp',
    alt: 'Fachada iluminada da Agroshopping à noite em Engenheiro Coelho',
    caption: 'Fachada iluminada ao entardecer',
    width: 294,
    height: 220,
  },
];
