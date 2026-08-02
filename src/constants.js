export const LANGUAGE_VERSIONS = {
  javascript: "12.14.0",
  typescript: "3.7.4",
  python: "3.8.1",
  java: "13.0.1",
  csharp: "Mono 6.6.0.161",
  php: "7.4.1",
};

// Judge0 CE (https://ce.judge0.com) language IDs
export const JUDGE0_LANGUAGE_IDS = {
  javascript: 63,
  typescript: 74,
  python: 71,
  java: 62,
  csharp: 51,
  php: 68,
};

export const CODE_SNIPPETS = {
  javascript: `\nfunction greet(name) {\n\tconsole.log("Hello, " + name + "!");\n}\n\ngreet("rishabh");\n`,
  typescript: `\ntype Params = {\n\tname: string;\n}\n\nfunction greet(data: Params) {\n\tconsole.log("Hello, " + data.name + "!");\n}\n\ngreet({ name: "rishabh" });\n`,
  python: `\ndef greet(name):\n\tprint("Hello, " + name + "!")\n\ngreet("rishabh")\n`,
  java: `\npublic class HelloWorld {\n\tpublic static void main(String[] args) {\n\t\tSystem.out.println("Hello rishabh");\n\t}\n}\n`,
  csharp:
    'using System;\n\nnamespace HelloWorld\n{\n\tclass Hello { \n\t\tstatic void Main(string[] args) {\n\t\t\tConsole.WriteLine("Hello rishabh in C#");\n\t\t}\n\t}\n}\n',
  php: "<?php\n\n$name = 'rishabh';\necho $name;\n",
};
