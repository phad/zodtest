import { numFolks } from "./parser";
 
describe("Parser", () => {
  describe("Given a JSON document describing two folks", () => {
    const doc = `{
    "folk":[{
        "name": "Dave",
        "age": 31
    }, {
        "name": "Sarah",
        "age": 19
    }]
}
`;
    test("it reads two folks", async () => {
      expect(numFolks(doc)).toEqual(2);
    });
  });
});
