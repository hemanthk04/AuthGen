import { randomStringGenerator } from "./randomStringGenerator";

export const generateUsername = (rules) => {
  let chars = "abcdefghijklmnopqrstuvwxyz";
  if (rules.includeNumbers) chars += "0123456789";
  if (rules.includeSpecialChars) chars += "_-.";

  const length =
    Math.floor(Math.random() * (rules.maxLength - rules.minLength + 1)) +
    rules.minLength;
  const baseLength = length - rules.prefix.length - rules.suffix.length;

  if (baseLength < 1) return rules.prefix + rules.suffix;

  return rules.prefix + randomStringGenerator(baseLength, chars) + rules.suffix;
};

export const generatePassword = (rules) => {
  let chars = "";
  let required = [];

  if (rules.includeLowercase) {
    const lower = rules.excludeAmbiguous
      ? "abcdefghjkmnpqrstuvwxyz"
      : "abcdefghijklmnopqrstuvwxyz";
    chars += lower;
    required.push(lower.charAt(Math.floor(Math.random() * lower.length)));
  }
  if (rules.includeUppercase) {
    const upper = rules.excludeAmbiguous
      ? "ABCDEFGHJKLMNPQRSTUVWXYZ"
      : "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    chars += upper;
    required.push(upper.charAt(Math.floor(Math.random() * upper.length)));
  }
  if (rules.includeNumbers) {
    const nums = rules.excludeAmbiguous ? "23456789" : "0123456789";
    chars += nums;
    required.push(nums.charAt(Math.floor(Math.random() * nums.length)));
  }
  if (rules.includeSpecialChars) {
    const special = "!@#$%^&*()_+-=[]{}|;:,.<>?";
    chars += special;
    required.push(special.charAt(Math.floor(Math.random() * special.length)));
  }

  if (chars === "") return "";

  const length =
    Math.floor(Math.random() * (rules.maxLength - rules.minLength + 1)) +
    rules.minLength;
  const remaining = length - required.length;

  let password =
    required.join("") + randomStringGenerator(Math.max(0, remaining), chars);
  return password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
};

export const validateRules = (count, usernameRules, passwordRules) => {
  if (count < 1 || count > 10000)
    return "Please enter a count between 1 and 10,000";
  if (usernameRules.minLength > usernameRules.maxLength)
    return "Username min length cannot be greater than max length";
  if (passwordRules.minLength > passwordRules.maxLength)
    return "Password min length cannot be greater than max length";
  if (
    !passwordRules.includeUppercase &&
    !passwordRules.includeLowercase &&
    !passwordRules.includeNumbers &&
    !passwordRules.includeSpecialChars
  ) {
    return "Please select at least one character type for passwords";
  }
  return null;
};

export const generateCredentials = (count, usernameRules, passwordRules) => {
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      username: generateUsername(usernameRules),
      password: generatePassword(passwordRules),
    });
  }
  return data;
};
