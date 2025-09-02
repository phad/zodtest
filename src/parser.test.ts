import { numFolks, parseFolkDoc } from "./parser";
import { ZodError } from "zod";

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
      expect(parsed.folk.length).toEqual(2);
      expect(parsed.folk.at(0)?.age).toEqual(31);
      expect(parsed.folk.at(1)?.email).toEqual("sarah@example.com");
    });
  });

  describe("Given a JSON doc containing a valid ISO date", () => {
    const doc = `{
    "folk": [{
      "name": "Pete",
      "age": 45,
      "dateOfBirth": "1980-07-30",
      "height": 181.9,
      "hairColour": "grey"
      }]
    }
    `;

    test("it reads Pete's date of birth", async () => {
      const parsed = parseFolkDoc(doc);
      expect(parsed.folk.length).toEqual(1);
      expect(parsed.folk.at(0)?.age).toEqual(45);
      const dob = parsed.folk.at(0)?.dateOfBirth as string;
      expect(new Date(dob).getFullYear()).toEqual(1980);
    });
  });

  describe("Given a JSON doc containing an invalid ISO date", () => {
    const doc = `{
    "folk": [{
      "name": "Michelle",
      "age": 15,
      "dateOfBirth": "2010/03/09",
      "height": 121.8,
      "hairColour": "blonde"
      }]
    }
    `;

    test("it fails to validate Michelle's date of birth", async () => {
      try {
        const parsed = parseFolkDoc(doc);
      } catch (e: any) {
        expect(e).toBeInstanceOf(ZodError);
        const ze = e as ZodError;
        expect(ze.message).toContain("Invalid ISO date");
      }
    });
  });
});
