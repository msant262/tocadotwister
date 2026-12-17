// Base de alimentos para ratos Twister — usada na página /alimentos
export type StatusAlimento = 'seguro' | 'moderacao' | 'toxico'
export type CategoriaAlimento = 'Frutas' | 'Vegetais' | 'Proteínas' | 'Grãos e carboidratos' | 'Outros'

export interface Alimento {
  nome: string
  categoria: CategoriaAlimento
  status: StatusAlimento
  observacao: string
}

export const statusLabels: Record<StatusAlimento, string> = {
  seguro: 'Seguro',
  moderacao: 'Com moderação',
  toxico: 'Tóxico / proibido',
}

export const alimentos: Alimento[] = [
  // Frutas
  { nome: 'Banana', categoria: 'Frutas', status: 'seguro', observacao: 'Em pequenas porções, 2–3x por semana. Rica em açúcar, não exagerar.' },
  { nome: 'Maçã', categoria: 'Frutas', status: 'seguro', observacao: 'Sem sementes e sem miolo. Em pedaços pequenos.' },
  { nome: 'Morango', categoria: 'Frutas', status: 'seguro', observacao: 'Bem lavado, em pedaços pequenos, como petisco ocasional.' },
  { nome: 'Mirtilo (blueberry)', categoria: 'Frutas', status: 'seguro', observacao: 'Algumas unidades como recompensa de treino.' },
  { nome: 'Framboesa', categoria: 'Frutas', status: 'seguro', observacao: 'Ocasional, em pequenas quantidades.' },
  { nome: 'Melancia', categoria: 'Frutas', status: 'seguro', observacao: 'Pouca quantidade, sem sementes. Boa para hidratação em dias quentes.' },
  { nome: 'Melão', categoria: 'Frutas', status: 'seguro', observacao: 'Ocasional, em cubos pequenos.' },
  { nome: 'Manga', categoria: 'Frutas', status: 'seguro', observacao: 'Ocasional, em pequenas porções. Açúcar elevado.' },
  { nome: 'Pêssego', categoria: 'Frutas', status: 'seguro', observacao: 'Sem caroço, em pedaços pequenos.' },
  { nome: 'Pera', categoria: 'Frutas', status: 'seguro', observacao: 'Sem sementes, em pedaços pequenos.' },
  { nome: 'Uva', categoria: 'Frutas', status: 'seguro', observacao: 'Sem sementes, poucas unidades. Açúcar concentrado.' },
  { nome: 'Ameixa', categoria: 'Frutas', status: 'seguro', observacao: 'Sem caroço, ocasional.' },
  { nome: 'Cereja', categoria: 'Frutas', status: 'seguro', observacao: 'Sem caroço, ocasional.' },
  { nome: 'Kiwi', categoria: 'Frutas', status: 'moderacao', observacao: 'Com moderação: acidez pode irritar. Pequenas porções ocasionais.' },
  { nome: 'Laranja, limão e cítricos', categoria: 'Frutas', status: 'toxico', observacao: 'PROIBIDO para machos: d-limoneno causa danos renais. Fêmeas com moderação, mas mais seguro evitar.' },
  { nome: 'Abacate', categoria: 'Frutas', status: 'toxico', observacao: 'Evitar: contém persina e tem alto teor de gordura.' },
  { nome: 'Frutas secas e uvas-passas', categoria: 'Frutas', status: 'moderacao', observacao: 'Açúcar muito concentrado. Evitar ou oferecer raramente em quantidade mínima.' },
  { nome: 'Frutas em calda e enlatadas', categoria: 'Frutas', status: 'toxico', observacao: 'Xarope e açúcar adicionado. Sempre fruta fresca.' },
  { nome: 'Sucos industrializados e polpas', categoria: 'Frutas', status: 'toxico', observacao: 'Açúcar adicionado e conservantes. Não oferecer.' },

  // Vegetais
  { nome: 'Brócolis', categoria: 'Vegetais', status: 'seguro', observacao: 'Pode oferecer com frequência, cru ou levemente cozido.' },
  { nome: 'Couve-flor', categoria: 'Vegetais', status: 'seguro', observacao: 'Pode oferecer com frequência, em pedaços pequenos.' },
  { nome: 'Cenoura', categoria: 'Vegetais', status: 'seguro', observacao: 'Ralada ou em rodelas finas. Boa para roer.' },
  { nome: 'Abobrinha', categoria: 'Vegetais', status: 'seguro', observacao: 'Pode oferecer com frequência, crua ou cozida.' },
  { nome: 'Pepino', categoria: 'Vegetais', status: 'seguro', observacao: 'Hidratante, em rodelas finas.' },
  { nome: 'Espinafre', categoria: 'Vegetais', status: 'moderacao', observacao: 'Com moderação: oxalatos em excesso não são ideais. Variar folhas.' },
  { nome: 'Alface', categoria: 'Vegetais', status: 'moderacao', observacao: 'Com moderação: muita água, pouco nutriente. Variar com folhas escuras.' },
  { nome: 'Ervilha', categoria: 'Vegetais', status: 'seguro', observacao: 'Fresca ou congelada, descongelada. Boa para foraging.' },
  { nome: 'Milho', categoria: 'Vegetais', status: 'moderacao', observacao: 'Com moderação: carboidrato concentrado. Espiga pequena como enriquecimento.' },
  { nome: 'Batata-doce cozida', categoria: 'Vegetais', status: 'seguro', observacao: 'Sempre cozida e sem temperos. Nunca crua.' },
  { nome: 'Abóbora', categoria: 'Vegetais', status: 'seguro', observacao: 'Cozida, em pedaços pequenos.' },
  { nome: 'Rabanete', categoria: 'Vegetais', status: 'seguro', observacao: 'Em rodelas finas, ocasional.' },
  { nome: 'Batata crua', categoria: 'Vegetais', status: 'toxico', observacao: 'Crua contém solanina. Não oferecer.' },
  { nome: 'Tomate verde e folhas de tomate', categoria: 'Vegetais', status: 'toxico', observacao: 'Partes verdes contêm solanina. Evitar.' },
  { nome: 'Cebola e alho', categoria: 'Vegetais', status: 'toxico', observacao: 'Tóxicos para o sistema digestivo e sangue. Nunca oferecer.' },
  { nome: 'Feijão cru', categoria: 'Vegetais', status: 'toxico', observacao: 'Lectinas tóxicas. Sempre bem cozido e sem sal, ocasionalmente.' },

  // Proteínas
  { nome: 'Ovo cozido sem sal', categoria: 'Proteínas', status: 'seguro', observacao: '2–3x por semana, em pedaços pequenos. Sempre cozido.' },
  { nome: 'Frango cozido sem temperos', categoria: 'Proteínas', status: 'seguro', observacao: 'Sem sal, pele ou temperos. Em pequenas porções.' },
  { nome: 'Peixe cozido sem temperos', categoria: 'Proteínas', status: 'seguro', observacao: 'Sem espinhas, sal ou temperos. Ocasional.' },
  { nome: 'Iogurte natural sem açúcar', categoria: 'Proteínas', status: 'moderacao', observacao: 'Colher pequena, ocasional. Sem adoçantes ou sabores.' },
  { nome: 'Queijo', categoria: 'Proteínas', status: 'moderacao', observacao: 'Pedaço muito pequeno, ocasional. Alto teor de gordura e sal.' },
  { nome: 'Insetos desidratados (tenébrios, grilos)', categoria: 'Proteínas', status: 'seguro', observacao: 'Boa fonte de proteína e enriquecimento. Vendidos em lojas especializadas.' },
  { nome: 'Carne crua', categoria: 'Proteínas', status: 'toxico', observacao: 'Risco de bactérias e parasitas. Sempre cozida.' },
  { nome: 'Ovo cru', categoria: 'Proteínas', status: 'toxico', observacao: 'Risco de salmonela e avidina. Sempre cozido.' },
  { nome: 'Embutidos e carnes processadas', categoria: 'Proteínas', status: 'toxico', observacao: 'Sal, nitritos e conservantes. Nunca oferecer.' },

  // Grãos e carboidratos
  { nome: 'Arroz cozido sem sal', categoria: 'Grãos e carboidratos', status: 'moderacao', observacao: 'Com moderação, como complemento ocasional.' },
  { nome: 'Massa cozida sem sal', categoria: 'Grãos e carboidratos', status: 'moderacao', observacao: 'Com moderação, sem molhos nem temperos.' },
  { nome: 'Pão integral', categoria: 'Grãos e carboidratos', status: 'moderacao', observacao: 'Pedaço pequeno, ocasional. Evitar pães com açúcar ou aditivos.' },
  { nome: 'Aveia', categoria: 'Grãos e carboidratos', status: 'seguro', observacao: 'Flocos naturais, como complemento da ração ou papinha ocasional.' },
  { nome: 'Quinoa cozida', categoria: 'Grãos e carboidratos', status: 'seguro', observacao: 'Cozida, sem sal, em pequenas porções.' },
  { nome: 'Nozes e castanhas', categoria: 'Grãos e carboidratos', status: 'moderacao', observacao: 'Com moderação e sem sal: muito calóricas. Pedaços pequenos, ocasional.' },
  { nome: 'Sementes de girassol', categoria: 'Grãos e carboidratos', status: 'moderacao', observacao: 'Com moderação: ricas em gordura. Algumas unidades como recompensa.' },
  { nome: 'Salgadinhos, doces e biscoitos', categoria: 'Grãos e carboidratos', status: 'toxico', observacao: 'Sal, açúcar, conservantes e aditivos. Nunca oferecer.' },
  { nome: 'Chocolate', categoria: 'Grãos e carboidratos', status: 'toxico', observacao: 'Teobromina: pode causar convulsões e morte. NUNCA oferecer, em nenhuma forma.' },
  { nome: 'Comida humana temperada', categoria: 'Grãos e carboidratos', status: 'toxico', observacao: 'Sal, óleo, temperos e aditivos. Sempre alimentos simples e naturais.' },

  // Outros
  { nome: 'Água', categoria: 'Outros', status: 'seguro', observacao: 'Sempre disponível e fresca, preferencialmente em bebedouro de bilha, trocada diariamente.' },
  { nome: 'Ração extrusada de qualidade', categoria: 'Outros', status: 'seguro', observacao: 'Base da alimentação: nutrição balanceada em cada mordida.' },
  { nome: 'Mix de sementes', categoria: 'Outros', status: 'moderacao', observacao: 'Se usado, exige conhecimento para balancear: ratos selecionam as partes favoritas. Extrusada é mais segura para iniciantes.' },
  { nome: 'Leite e laticínios líquidos', categoria: 'Outros', status: 'moderacao', observacao: 'Evitar na prática: muitos ratos têm intolerância à lactose. Prefira água.' },
  { nome: 'Café, chá e bebidas com cafeína', categoria: 'Outros', status: 'toxico', observacao: 'Cafeína é perigosa para ratos. Nunca oferecer.' },
  { nome: 'Álcool', categoria: 'Outros', status: 'toxico', observacao: 'Tóxico e potencialmente fatal. Nunca oferecer.' },
]
