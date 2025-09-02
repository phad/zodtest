import * as z from "zod"; 

const Folk = z.object({ 
  name: z.string(),
  age: z.number(),
  email: z.email().optional(),
});

const FolkDoc = z.object({
    folk: z.array(Folk),
});

export function numFolks(docJSON: string): Number {
    const doc = JSON.parse(docJSON);
    const parsed = FolkDoc.parse(doc);
    return parsed.folk.length;
};
