import { numFolks, parseFolkDoc } from "./parser";
 
describe("Parser", () => {
  describe("Given a JSON document describing two folks", () => {
    const doc = `{
    "folk":[{
        "name": "Dave",
        "age": 31,
        "height": 172.3,
        "hairColour": "red"
    }, {
        "name": "Sarah",
        "age": 19,
        "height": 148.0,
        "email": "sarah@example.com",
        "hairColour": "brown"
    }]
}
`;
    test("it reads two folks", async () => {
      expect(numFolks(doc)).toEqual(2);
    });

    test("we can read particular properties from individual Folk", async () => {
      const parsed = parseFolkDoc(doc);
      expect(parsed.folk.at(0)?.age).toEqual(31);
      expect(parsed.folk.at(1)?.email).toEqual("sarah@example.com");
    });
  });
});
