import { readDoc } from "./parser";

describe("Parser", () => {
  describe("readDoc", () => {
    test("it reads two folk", async () => {
      const numFolk = readDoc();
      expect(numFolk).toEqual(2);
    });
  });
});
