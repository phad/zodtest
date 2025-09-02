import * as z from "zod"; 

const Folk = z.object({ 
  name: z.string(),
  age: z.number(),
  dateOfBirth: z.iso.date().optional(),
  email: z.email().optional(),
  height: z.float32().min(0.0).max(200.0),
  hairColour: z.literal(["brown", "black", "blonde", "red", "grey"]),
});

export type Folk = z.infer<typeof Folk>;

const FolkDoc = z.object({
    folk: z.array(Folk),
});

export type FolkDoc = z.infer<typeof FolkDoc>;

export function parseFolkDoc(docJSON: string): FolkDoc {
    const doc = JSON.parse(docJSON);
    const parsed = FolkDoc.parse(doc);
    return parsed;
}

export function numFolks(docJSON: string): Number {
    return parseFolkDoc(docJSON).folk.length;
};

