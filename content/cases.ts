// Case studies — guide-adjacent deep dives. Stays in code (not MDX) because each
// case has its own structured shape and bespoke diagrams in the rendering component.

export type BotoxAspect = {
  id: 'angle' | 'distance' | 'light';
  title: string;
  hint: string;
};

export const botoxDeepDive = {
  id: 'botox-testa-glabela',
  eyebrow: 'Caso prático',
  title: 'Botox de testa e glabela',
  intro:
    'Botox engana fácil quando a foto muda. Padronize ângulo, distância e luz, e a evolução fica honesta.',
  aspects: [
    {
      id: 'angle',
      title: 'Ângulo',
      hint: 'Faça as duas posições, no antes e no depois.',
    },
    {
      id: 'distance',
      title: 'Distância',
      hint: 'Câmera traseira. Sem zoom digital.',
    },
    {
      id: 'light',
      title: 'Posição da luz',
      hint: 'Luz frontal. Mesmo horário se for janela.',
    },
  ] as const satisfies readonly BotoxAspect[],
} as const;
