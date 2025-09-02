// TODO: this.
//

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

export function readDoc(): Number {
    const parsed = JSON.parse(doc);
    return parsed.folk.length;
};
