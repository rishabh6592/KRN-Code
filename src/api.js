import axios from "axios";
import { JUDGE0_LANGUAGE_IDS } from "./constants";

const API = axios.create({
  baseURL: "https://ce.judge0.com",
});

// Judge0 wants source code (and returns output) as Base64 — this keeps
// special characters / newlines safe over JSON.
const encode = (str) => btoa(unescape(encodeURIComponent(str || "")));
const decode = (str) => (str ? decodeURIComponent(escape(atob(str))) : "");

export const executeCode = async (language, sourceCode) => {
  const { data } = await API.post(
    "/submissions/?base64_encoded=true&wait=true",
    {
      source_code: encode(sourceCode),
      language_id: JUDGE0_LANGUAGE_IDS[language],
    }
  );

  const stdout = decode(data.stdout);
  const stderr = decode(data.stderr);
  const compileOutput = decode(data.compile_output);

  const hasError = Boolean(stderr || compileOutput);
  const output =
    stdout ||
    stderr ||
    compileOutput ||
    data.message ||
    (data.status && data.status.description) ||
    "No output";

  // Keep the same shape the rest of the app already expects:
  // { run: { output, stderr } }
  return {
    run: {
      output,
      stderr: hasError,
    },
  };
};
