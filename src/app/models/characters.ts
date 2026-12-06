export interface Character {
    id: number;
    alias: string;
    name: string;
    imageUrl: string;
    description: string | null;
    faction: string | null;
    type: string;
    gender: string;
    dialogues: Dialogue[];
}

export interface Dialogue{
    id: number;
    text:string;
}
