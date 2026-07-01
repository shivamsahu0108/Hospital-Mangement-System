const BloodGroupReverseMap: any = {
  A_POSITIVE: "A+",
  A_NEGATIVE: "A-",
  B_POSITIVE: "B+",
  B_NEGATIVE: "B-",
  AB_POSITIVE: "AB+",
  AB_NEGATIVE: "AB-",
  O_POSITIVE: "O+",
  O_NEGATIVE: "O-",
};
const EachWardCapitalize = (word: string) => {
  return word.charAt(0).toUpperCase() + word.slice(1);
};
export { BloodGroupReverseMap,EachWardCapitalize };
