export type PetSector = 'cachorro' | 'gato';

export interface CatalogProduct {
  id: string;
  code: string;
  sector: PetSector;
  sectorLabel: string;
  subcategory: string;
  brand: string;
  name: string;
  shortName: string;
  weight: string;
  price: number;
  clubPrice: number;
  description: string;
  highlights: string[];
  images: [string, string];
}

export const DEMO_CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'selections-for-pet-caes-adultos',
    code: 'AGS-C001',
    sector: 'cachorro',
    sectorLabel: 'Cães',
    subcategory: 'Rações Secas',
    brand: 'Selections For Pet',
    name: 'Ração Selections For Pet para Cães Adultos Médios e Grandes Sabor Carne e Frango',
    shortName: 'Selections For Pet Adultos Carne e Frango',
    weight: '15 kg',
    price: 139.9,
    clubPrice: 125.9,
    description:
      'Alimento completo desenvolvido para cães adultos de portes médio e grande, com combinação equilibrada de carne e frango para apoiar energia diária, digestão saudável e pelagem bonita.',
    highlights: [
      'Indicado para cães adultos de porte médio e grande',
      'Sabor carne e frango com alta palatabilidade',
      'Nutrição completa para a rotina diária',
    ],
    images: [
      '/media/produtos/selections-for-pet-1.webp',
      '/media/produtos/selections-for-pet-2.webp',
    ],
  },
  {
    id: 'granplus-gourmet-sache-carne',
    code: 'AGS-C002',
    sector: 'cachorro',
    sectorLabel: 'Cães',
    subcategory: 'Rações Úmidas',
    brand: 'GranPlus Gourmet',
    name: 'Ração Úmida GranPlus Gourmet Sachê para Cães Adultos Sabor Carne — 100g',
    shortName: 'GranPlus Gourmet Sachê Carne 100g',
    weight: '100g',
    price: 3.9,
    clubPrice: 3.5,
    description:
      'Pedaços cozidos a vapor ao molho sabor carne, formulados para complementar a refeição seca ou oferecer uma refeição úmida nutritiva e saborosa para cães adultos.',
    highlights: [
      'Embalagem prática de 100g por porção',
      'Auxilia na hidratação diária do cão',
      'Textura macia com molho sabor carne',
    ],
    images: [
      '/media/produtos/granplus-sache-1.webp',
      '/media/produtos/granplus-sache-2.webp',
    ],
  },
  {
    id: 'pure-churu-atum-salmao-56g',
    code: 'AGS-G001',
    sector: 'gato',
    sectorLabel: 'Gatos',
    subcategory: 'Petiscos Cremosos',
    brand: 'Inaba Churu',
    name: 'Purê Churu Atum e Salmão para Gatos 56g',
    shortName: 'Purê Churu Atum e Salmão 56g',
    weight: '56g (4 tubos de 14g)',
    price: 24.99,
    clubPrice: 22.49,
    description:
      'Petisco cremoso feito com atum e salmão, com alta umidade para apoiar a hidratação dos felinos. Ideal para oferecer direto do tubo, fortalecer o vínculo ou finalizar a refeição.',
    highlights: [
      'Contém 4 tubos individuais de 14g',
      'Alta umidade para auxiliar na hidratação',
      'Textura cremosa irresistível para gatos',
    ],
    images: [
      '/media/produtos/churu-atum-salmao-1.webp',
      '/media/produtos/churu-atum-salmao-2.webp',
    ],
  },
  {
    id: 'areia-viva-verde-graos-finos',
    code: 'AGS-G002',
    sector: 'gato',
    sectorLabel: 'Gatos',
    subcategory: 'Higiene e Areias',
    brand: 'Viva Verde',
    name: 'Areia Higiênica Viva Verde Grãos Finos para Gatos',
    shortName: 'Areia Higiênica Viva Verde Grãos Finos',
    weight: '4 kg',
    price: 54.9,
    clubPrice: 49.4,
    description:
      'Areia biodegradável de origem vegetal com grãos finos de rápida absorção e formação de torrões firmes, ajudando no controle eficiente de odores no dia a dia.',
    highlights: [
      'Grãos finos e macios para as patas do gato',
      'Formação de torrão firme e fácil limpeza',
      'Fórmula vegetal com controle de odores',
    ],
    images: [
      '/media/produtos/viva-verde-areia-1.webp',
      '/media/produtos/viva-verde-areia-2.webp',
    ],
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
