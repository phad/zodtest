import { numFolks } from "./parser";
 
describe("Parser", () => {
  describe("Given a JSON document describing two folks", () => {
    const doc = `{
    "folk":[{
        "name": "Dave",
        "age": 31
    }, {
        "name": "Sarah",
        "age": 19,
        "email": "sarah@example.com"
    }]
}
`;
    test("it reads two folks", async () => {
      expect(numFolks(doc)).toEqual(2);
    });

  });
});
