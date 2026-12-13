// types/message.ts
export type Message =
  | { id: string; kind: "text"; text: string }
  | { id: string; kind: "photo"; uri: string }
  | { id: string; kind: "location"; latitude: number; longitude: number; approximate: boolean };
