import {
  Banknote,
  BriefcaseBusiness,
  Building2,
  FileSignature,
  Handshake,
  Landmark,
  Network,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  UsersRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const brand = {
  name: 'Claudia Antunes',
  title: 'Consultoria Jurídica Estratégica',
  phone: '+5511999999999',
  whatsappMessage:
    'Olá, Claudia. Gostaria de agendar uma consultoria jurídica estratégica.',
  email: 'contato@claudiamartins.com.br',
  address: 'Av. Paulista, 1374 - Bela Vista, São Paulo - SP',
};

export const navItems = [
  ['Início', '#home'],
  ['Sobre', '#about'],
  ['Serviços', '#services'],
  ['Depoimentos', '#testimonials'],
  ['Artigos', '#articles'],
  ['Contato', '#location'],
] as const;

export const credentials = [
  'Atuacao em consultoria juridica para empresas nacionais e multinacionais',
  'Formacao em Direito, Psicologia e Sociologia',
  'Especializacoes voltadas a negocios, risco e tomada de decisao',
  'Abordagem preventiva para reduzir exposicao juridica e proteger patrimonio',
];

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: 'Consultoria Jurídica',
    description:
      'Orientacao executiva para decisoes sensiveis, contratos, riscos e estruturas de protecao.',
    icon: Scale,
  },
  {
    title: 'Direito Empresarial / Direito de Negócios',
    description:
      'Analise juridica para operacoes, parcerias, crescimento empresarial e governanca.',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Direito Societario',
    description:
      'Estruturacao de sociedades, reorganizacoes, acordos de socios e seguranca decisoria.',
    icon: Network,
  },
  {
    title: 'Planejamento Patrimonial',
    description:
      'Organizacao de patrimonio, sucessao e protecao de ativos com visao juridica estrategica.',
    icon: FileSignature,
  },
  {
    title: 'Planejamento Financeiro',
    description:
      'Leitura juridica e patrimonial para organizar ativos, responsabilidades e sucessao.',
    icon: Banknote,
  },
  {
    title: 'Direito de Família',
    description:
      'Conducao estrategica em acordos, sucessoes, patrimonio e conflitos familiares complexos.',
    icon: UsersRound,
  },
];

export const articles = [
  {
    category: 'Risco empresarial',
    title: 'Como a consultoria preventiva reduz custos juridicos invisiveis',
    excerpt:
      'Uma leitura pratica sobre contratos, governanca e decisoes que evitam litigios antes que eles existam.',
    date: '12 Jun 2026',
  },
  {
    category: 'Societario',
    title: 'Acordo de socios: o documento que protege a empresa nos momentos dificeis',
    excerpt:
      'Pontos essenciais para empresas em crescimento que precisam preservar relacoes e continuidade.',
    date: '28 Mai 2026',
  },
  {
    category: 'Patrimonio',
    title: 'Planejamento sucessorio como estrategia de negocios',
    excerpt:
      'Por que familias empresarias devem tratar sucessao como governanca, nao como improviso.',
    date: '07 Mai 2026',
  },
];

export const testimonials = [
  {
    name: 'Marina Azevedo',
    position: 'CEO, Azevedo Ventures',
    text: 'A Claudia trouxe clareza para uma decisao societaria delicada. O trabalho combinou rigor juridico, visao de negocio e uma leitura humana do contexto.',
    rating: 5,
  },
  {
    name: 'Ricardo Sampaio',
    position: 'Diretor Financeiro, Grupo Nexo',
    text: 'A consultoria preventiva reorganizou nossos contratos e criou uma base muito mais segura para negociacoes com clientes corporativos.',
    rating: 5,
  },
  {
    name: 'Helena Torres',
    position: 'Fundadora, Torres Lab',
    text: 'Recebemos orientacao objetiva, sofisticada e aplicavel. A estrategia juridica passou a participar das decisoes antes do problema aparecer.',
    rating: 5,
  },
];

export const trustIcons = [ShieldCheck, Building2, Handshake, Landmark, Sparkles, Star];
