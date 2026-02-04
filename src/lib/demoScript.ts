export type DemoMessage = {
  type: "ai" | "user";
  text: string;
};

export const DEMO_SCRIPT: DemoMessage[] = [
  {
    type: "ai",
    text: "Vamos começar. Me conte sobre um projeto que você fez e qual foi seu impacto."
  },
  {
    type: "user",
    text: "Eu trabalhei em um sistema e melhorei algumas partes do desempenho."
  },
  {
    type: "ai",
    text: "Boa direção. Agora deixe isso forte: qual era o problema, o que você fez exatamente e qual foi o resultado em números?"
  },
  {
    type: "ai",
    text: "No Interviewly, você treina esse tipo de resposta até ficar natural, clara e convincente."
  }
];

export const SCORE_VALUES = [
  { key: "Clareza", value: 86 },
  { key: "Confiança", value: 74 },
  { key: "Profundidade", value: 81 }
];
